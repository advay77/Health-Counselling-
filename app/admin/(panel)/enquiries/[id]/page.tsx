import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, enquiryStatus, packages, staff } from "@/db/schema";
import { isAdmin, requireStaff } from "@/lib/auth";
import { istDateTime, label } from "@/lib/format";
import { updateEnquiry } from "../actions";

export default async function EnquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireStaff();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const scope = isAdmin(me) ? eq(enquiries.id, id) : and(eq(enquiries.id, id), eq(enquiries.assignedToId, me.id));
  const [e] = await db.select().from(enquiries).where(scope).limit(1);
  if (!e) notFound();
  const [pkg] = e.preferredPackageId ? await db.select().from(packages).where(eq(packages.id, e.preferredPackageId)) : [];
  const team = isAdmin(me) ? await db.select().from(staff).where(eq(staff.active, true)).orderBy(asc(staff.name)) : [];

  const fields: [string, string | null | undefined][] = [
    ["Type", label(e.vertical)],
    ["Received", istDateTime(e.createdAt)],
    ["Student", e.studentName],
    ["Date of birth", e.dateOfBirth],
    ["Class / level", e.educationLevel],
    ["School / college", e.institution],
    ["Board / university", e.board],
    ["Stream", e.stream],
    ["Student phone", e.studentPhone],
    ["Email", e.email],
    ["Parent / guardian", e.parentName],
    ["Parent phone", e.parentPhone],
    ["Career field", e.careerField],
    ["Main concern", e.concern],
    ["Preferred package", pkg?.name],
    ["Session language", e.sessionLanguage],
    ["Message", e.message],
    ...Object.entries(e.details ?? {}),
    ["Consent", [e.consentPrivacy && "privacy", e.consentTerms && "terms", e.consentParent && "parent/guardian", e.consentMarketing && "marketing"].filter(Boolean).join(", ") || "none recorded"],
  ];

  return (
    <>
      <p><Link href="/admin/enquiries/">← Enquiries</Link></p>
      <h1>{e.reference}</h1>
      <div className="scroll">
        <table>
          <tbody>
            {fields.filter(([, v]) => v).map(([k, v]) => (
              <tr key={k}><th style={{ width: 200 }}>{k}</th><td style={{ whiteSpace: "pre-wrap" }}>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Follow-up</h2>
      <form action={updateEnquiry} className="form">
        <input type="hidden" name="id" value={e.id} />
        <label>Status
          <select name="status" defaultValue={e.status}>
            {enquiryStatus.enumValues.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        </label>
        {isAdmin(me) ? (
          <label>Assigned to
            <select name="assignedToId" defaultValue={e.assignedToId ?? ""}>
              <option value="">Nobody yet</option>
              {team.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.role})</option>)}
            </select>
          </label>
        ) : null}
        <label className="full">Notes<textarea name="notes" defaultValue={e.notes ?? ""} /></label>
        <div className="full"><button type="submit">Save</button></div>
      </form>
    </>
  );
}
