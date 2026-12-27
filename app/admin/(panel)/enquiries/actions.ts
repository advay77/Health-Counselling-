"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { enquiries, enquiryStatus } from "@/db/schema";
import { audit } from "@/lib/audit";
import { isAdmin, requireStaff } from "@/lib/auth";

const Update = z.object({
  id: z.uuid(),
  status: z.enum(enquiryStatus.enumValues),
  notes: z.string().max(5000).optional(),
  assignedToId: z.union([z.uuid(), z.literal("")]).optional(),
});

export async function updateEnquiry(form: FormData) {
  const me = await requireStaff();
  const input = Update.parse(Object.fromEntries(form));
  const changes: Partial<typeof enquiries.$inferInsert> = { status: input.status, notes: input.notes ?? null };
  // Only admins decide who handles an enquiry; counsellors can only touch their own.
  if (isAdmin(me) && input.assignedToId !== undefined) changes.assignedToId = input.assignedToId || null;
  const scope = isAdmin(me) ? eq(enquiries.id, input.id) : and(eq(enquiries.id, input.id), eq(enquiries.assignedToId, me.id));
  const [row] = await db.update(enquiries).set(changes).where(scope).returning({ id: enquiries.id });
  if (!row) throw new Error("Enquiry not found or not assigned to you.");
  await audit(me.id, "update", "enquiry", input.id, changes);
  revalidatePath("/admin/enquiries/");
}
