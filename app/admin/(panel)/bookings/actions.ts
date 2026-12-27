"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { bookingStatus, bookings, reportStatus } from "@/db/schema";
import { audit } from "@/lib/audit";
import { isAdmin, requireStaff } from "@/lib/auth";

const Update = z.object({
  id: z.uuid(),
  status: z.enum(bookingStatus.enumValues),
  reportStatus: z.enum(reportStatus.enumValues),
  meetLink: z.union([z.literal(""), z.url().startsWith("https://")]),
  notes: z.string().max(5000),
  counsellorId: z.union([z.uuid(), z.literal("")]).optional(),
});

export async function updateBooking(form: FormData) {
  const me = await requireStaff();
  const f = Update.parse(Object.fromEntries(form));
  // "Confirmed" is set only by a verified payment, never by hand, so a booking cannot be marked
  // paid without the money arriving.
  const changes: Partial<typeof bookings.$inferInsert> = {
    reportStatus: f.reportStatus,
    meetLink: f.meetLink || null,
    notes: f.notes || null,
  };
  if (f.status !== "confirmed" && f.status !== "pending_payment") changes.status = f.status;
  if (isAdmin(me) && f.counsellorId !== undefined) changes.counsellorId = f.counsellorId || null;
  const scope = isAdmin(me) ? eq(bookings.id, f.id) : and(eq(bookings.id, f.id), eq(bookings.counsellorId, me.id));
  const [row] = await db.update(bookings).set(changes).where(scope).returning({ id: bookings.id });
  if (!row) throw new Error("Booking not found or not assigned to you.");
  await audit(me.id, "update", "booking", f.id, changes);
  revalidatePath("/admin/bookings/");
}
