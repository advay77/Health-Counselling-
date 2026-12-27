import Link from "next/link";
import { alias } from "drizzle-orm/pg-core";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { availabilitySlots, bookingStatus, bookings, enquiries, packages, reportStatus, staff } from "@/db/schema";
import { isAdmin, requireStaff } from "@/lib/auth";
import { istDateTime, label, rupees } from "@/lib/format";
import { updateBooking } from "./actions";

export default async function BookingsPage() {
  const me = await requireStaff();
  const counsellor = alias(staff, "counsellor");
  const rows = await db
    .select({ b: bookings, student: enquiries.studentName, enquiryId: enquiries.id, pkg: packages.name, who: counsellor.name, startsAt: availabilitySlots.startsAt })
    .from(bookings)
    .innerJoin(enquiries, eq(enquiries.id, bookings.enquiryId))
    .innerJoin(packages, eq(packages.id, bookings.packageId))
    .leftJoin(counsellor, eq(counsellor.id, bookings.counsellorId))
    .leftJoin(availabilitySlots, eq(availabilitySlots.id, bookings.slotId))
    .where(isAdmin(me) ? undefined : eq(bookings.counsellorId, me.id))
    .orderBy(desc(bookings.createdAt))
    .limit(200);
  const team = isAdmin(me) ? await db.select().from(staff).where(eq(staff.active, true)).orderBy(asc(staff.name)) : [];
  const editable = bookingStatus.enumValues.filter((s) => s !== "confirmed" && s !== "pending_payment");

  return (
    <>
      <h1>Bookings</h1>
      <p className="muted">A booking becomes “Confirmed” only when the payment is verified with the payment gateway.</p>
      {rows.length === 0 ? <p className="muted">No bookings yet. They will appear once online booking goes live.</p> : null}
      {rows.map(({ b, student, enquiryId, pkg, who, startsAt }) => (
        <details key={b.id}>
          <summary>
            {b.reference} · {student} · {pkg} · {startsAt ? istDateTime(startsAt) : "no slot"} · <span className="pill">{label(b.status)}</span>
          </summary>
          <p>
            Amount {rupees(b.amountPaise)} · Counsellor {who ?? "not assigned"} · <Link href={`/admin/enquiries/${enquiryId}/`}>Student details</Link>
          </p>
          <form action={updateBooking} className="form">
            <input type="hidden" name="id" value={b.id} />
            <label>Status
              <select name="status" defaultValue={b.status}>
                {b.status === "confirmed" || b.status === "pending_payment" ? <option value={b.status}>{label(b.status)}</option> : null}
                {editable.map((s) => <option key={s} value={s}>{label(s)}</option>)}
              </select>
            </label>
            <label>Report
              <select name="reportStatus" defaultValue={b.reportStatus}>
                {reportStatus.enumValues.map((s) => <option key={s} value={s}>{label(s)}</option>)}
              </select>
            </label>
            {isAdmin(me) ? (
              <label>Counsellor
                <select name="counsellorId" defaultValue={b.counsellorId ?? ""}>
                  <option value="">Not assigned</option>
                  {team.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </label>
            ) : null}
            <label className="full">Meeting link<input name="meetLink" type="url" placeholder="https://meet.google.com/…" defaultValue={b.meetLink ?? ""} /></label>
            <label className="full">Notes<textarea name="notes" defaultValue={b.notes ?? ""} /></label>
            <div className="full"><button type="submit">Save</button></div>
          </form>
        </details>
      ))}
    </>
  );
}
