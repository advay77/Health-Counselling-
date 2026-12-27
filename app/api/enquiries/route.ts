import { after, NextResponse, type NextRequest } from "next/server";
import { and, eq, gte } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { enquiries, packages } from "@/db/schema";
import { makeReference, phoneKey } from "@/lib/format";
import { deliverDue, enqueue } from "@/lib/outbox";

// Public endpoint used by the website's enquiry forms. Saves the enquiry, queues it for n8n, and
// answers with a reference number the student can quote.
const optional = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);

const Body = z.object({
  vertical: z.enum(["medical", "career"]),
  studentName: z.string().trim().min(2).max(100),
  studentPhone: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a 10-digit mobile number"),
  email: z.union([z.literal(""), z.email()]).optional().transform((v) => v || null),
  dateOfBirth: z.union([z.literal(""), z.iso.date()]).optional().transform((v) => v || null),
  educationLevel: optional(80),
  institution: optional(150),
  board: optional(80),
  stream: optional(80),
  parentName: optional(100),
  parentPhone: optional(20),
  careerField: optional(150),
  concern: optional(1500),
  preferredPackage: optional(80),
  sessionLanguage: optional(40),
  message: optional(3000),
  details: z.record(z.string().max(60), z.string().max(300)).optional().default({}),
  consentPrivacy: z.boolean().optional().default(false),
  consentTerms: z.boolean().optional().default(false),
  consentParent: z.boolean().optional().default(false),
  consentMarketing: z.boolean().optional().default(false),
  // Spam trap: real visitors never see or fill this field.
  company: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const json = await request.json().catch(() => null);
  const parsed = Body.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form.", fields: z.flattenError(parsed.error).fieldErrors }, { status: 400 });
  }
  const b = parsed.data;
  if (b.company) return NextResponse.json({ ok: true, reference: makeReference("XX") });

  const key = phoneKey(b.studentPhone);
  const prefix = b.vertical === "career" ? "CC" : "MC";

  // Same phone, same service, last 24 hours: treat as the same enquiry instead of a new lead.
  const since = new Date(Date.now() - 24 * 3600 * 1000);
  const [recent] = await db
    .select({ reference: enquiries.reference })
    .from(enquiries)
    .where(and(eq(enquiries.phoneKey, key), eq(enquiries.vertical, b.vertical), gte(enquiries.createdAt, since)))
    .limit(1);
  if (recent) return NextResponse.json({ ok: true, reference: recent.reference, duplicate: true });

  const [pkg] = b.preferredPackage ? await db.select({ id: packages.id }).from(packages).where(eq(packages.slug, b.preferredPackage)).limit(1) : [];
  const consented = b.consentPrivacy || b.consentTerms || b.consentParent || b.consentMarketing;

  const reference = await db.transaction(async (tx) => {
    const [row] = await tx
      .insert(enquiries)
      .values({
        reference: makeReference(prefix),
        vertical: b.vertical,
        studentName: b.studentName,
        dateOfBirth: b.dateOfBirth,
        educationLevel: b.educationLevel,
        institution: b.institution,
        board: b.board,
        stream: b.stream,
        studentPhone: b.studentPhone,
        phoneKey: key,
        email: b.email,
        parentName: b.parentName,
        parentPhone: b.parentPhone,
        careerField: b.careerField,
        concern: b.concern,
        preferredPackageId: pkg?.id ?? null,
        sessionLanguage: b.sessionLanguage,
        message: b.message,
        details: b.details,
        consentPrivacy: b.consentPrivacy,
        consentTerms: b.consentTerms,
        consentParent: b.consentParent,
        consentMarketing: b.consentMarketing,
        consentedAt: consented ? new Date() : null,
      })
      .returning();
    const { phoneKey: _k, notes: _n, assignedToId: _a, ...shared } = row;
    await enqueue(tx, "enquiry.created", shared);
    return row.reference;
  });

  // Send to n8n after replying, so a slow or offline n8n never delays or breaks the form.
  after(() => deliverDue(5).catch(() => undefined));
  return NextResponse.json({ ok: true, reference });
}
