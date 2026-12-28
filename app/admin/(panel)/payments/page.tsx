import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { bookings, enquiries, payments } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { istDateTime, label, rupees } from "@/lib/format";

export default async function PaymentsPage() {
  await requireStaff(["admin"]);
  const rows = await db
    .select({ p: payments, booking: bookings.reference, student: enquiries.studentName })
    .from(payments)
    .innerJoin(bookings, eq(bookings.id, payments.bookingId))
    .innerJoin(enquiries, eq(enquiries.id, bookings.enquiryId))
    .orderBy(desc(payments.createdAt))
    .limit(300);
  return (
    <>
      <h1>Payments</h1>
      <p className="muted">Filled in automatically by the payment gateway. Refunds are made from the gateway dashboard.</p>
      {rows.length === 0 ? (
        <div className="empty"><strong>No payments yet.</strong><span>They will appear once online payment goes live.</span></div>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Date</th><th>Booking</th><th>Student</th><th>Amount</th><th>Status</th><th>Gateway order</th><th>Verified by</th></tr></thead>
            <tbody>
              {rows.map(({ p, booking, student }) => (
                <tr key={p.id}>
                  <td>{istDateTime(p.createdAt)}</td>
                  <td>{booking}</td>
                  <td>{student}</td>
                  <td>{rupees(p.amountPaise)}</td>
                  <td><span className={p.status === "captured" ? "pill" : p.status === "failed" ? "pill warn" : "pill off"}>{label(p.status)}</span></td>
                  <td><code>{p.providerOrderId}</code></td>
                  <td>{p.verifiedVia ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
