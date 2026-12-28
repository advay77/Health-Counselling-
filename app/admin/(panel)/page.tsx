import Link from "next/link";
import { and, count, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { bookings, enquiries, outbox, payments } from "@/db/schema";
import { isAdmin, requireStaff } from "@/lib/auth";
import { istDateTime, label, rupees } from "@/lib/format";

export default async function Overview({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const me = await requireStaff();
  const { error } = await searchParams;
  const mine = isAdmin(me) ? undefined : eq(enquiries.assignedToId, me.id);
  const myBookings = isAdmin(me) ? undefined : eq(bookings.counsellorId, me.id);
  const monthStart = sql`date_trunc('month', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata'`;

  const [[newCount], [upcoming], [revenue], [failedEvents], recent] = await Promise.all([
    db.select({ n: count() }).from(enquiries).where(and(eq(enquiries.status, "new"), mine)),
    db.select({ n: count() }).from(bookings).where(and(eq(bookings.status, "confirmed"), myBookings)),
    isAdmin(me)
      ? db.select({ total: sql<number>`coalesce(sum(${payments.amountPaise}), 0)::int` }).from(payments).where(and(eq(payments.status, "captured"), gte(payments.createdAt, monthStart)))
      : Promise.resolve([{ total: 0 }]),
    isAdmin(me) ? db.select({ n: count() }).from(outbox).where(eq(outbox.status, "failed")) : Promise.resolve([{ n: 0 }]),
    db.select().from(enquiries).where(mine).orderBy(desc(enquiries.createdAt)).limit(8),
  ]);

  return (
    <>
      <h1>Overview</h1>
      {error === "forbidden" ? <p className="note">That page is for admins only.</p> : null}
      <div className="cards">
        <div className="card"><div className="n">{newCount.n}</div><div className="l">New enquiries{isAdmin(me) ? "" : " assigned to you"}</div></div>
        <div className="card"><div className="n">{upcoming.n}</div><div className="l">Confirmed bookings</div></div>
        {isAdmin(me) ? <div className="card"><div className="n">{rupees(revenue.total)}</div><div className="l">Payments received this month</div></div> : null}
        {isAdmin(me) ? <div className="card"><div className="n">{failedEvents.n}</div><div className="l"><Link href="/admin/automation/">Automation events that failed</Link></div></div> : null}
      </div>
      <h2>Latest enquiries</h2>
      {recent.length === 0 ? (
        <div className="empty"><strong>No enquiries yet.</strong><span>They show up here as soon as someone fills the website form.</span></div>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Reference</th><th>Student</th><th>Type</th><th>Status</th><th>Received</th></tr></thead>
            <tbody>
              {recent.map((e) => (
                <tr key={e.id}>
                  <td><Link href={`/admin/enquiries/${e.id}/`}>{e.reference}</Link></td>
                  <td>{e.studentName}</td>
                  <td>{label(e.vertical)}</td>
                  <td><span className={e.status === "new" ? "pill warn" : "pill"}>{label(e.status)}</span></td>
                  <td>{istDateTime(e.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
