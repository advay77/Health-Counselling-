import { and, asc, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { availabilitySlots, staff } from "@/db/schema";
import { isAdmin, requireStaff } from "@/lib/auth";
import { istDateTime, label } from "@/lib/format";
import { addSlots, blockSlot, deleteSlot, reopenSlot } from "./actions";

export default async function AvailabilityPage() {
  const me = await requireStaff();
  const team = isAdmin(me) ? await db.select().from(staff).where(eq(staff.active, true)).orderBy(asc(staff.name)) : [];
  const slots = await db
    .select({ s: availabilitySlots, who: staff.name })
    .from(availabilitySlots)
    .innerJoin(staff, eq(staff.id, availabilitySlots.counsellorId))
    .where(and(gte(availabilitySlots.endsAt, new Date()), isAdmin(me) ? undefined : eq(availabilitySlots.counsellorId, me.id)))
    .orderBy(asc(availabilitySlots.startsAt))
    .limit(300);
  const today = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);

  return (
    <>
      <h1>Availability</h1>
      <p className="muted">Times are in IST. Students will only be able to book open slots.</p>
      <form action={addSlots} className="form">
        {isAdmin(me) ? (
          <label>Counsellor
            <select name="counsellorId" defaultValue={me.id}>
              {team.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </label>
        ) : null}
        <label>Date<input type="date" name="date" min={today} required /></label>
        <label>First slot starts<input type="time" name="start" required /></label>
        <label>Slot length (minutes)<input type="number" name="minutes" min={15} max={240} defaultValue={45} required /></label>
        <label>Number of slots in a row<input type="number" name="count" min={1} max={12} defaultValue={1} required /></label>
        <div className="full"><button type="submit">Add slots</button></div>
      </form>
      <h2>Upcoming slots</h2>
      {slots.length === 0 ? (
        <div className="empty"><strong>No upcoming slots.</strong><span>Add slots above so students can book a time.</span></div>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Starts</th><th>Ends</th>{isAdmin(me) ? <th>Counsellor</th> : null}<th>Status</th><th></th></tr></thead>
            <tbody>
              {slots.map(({ s, who }) => (
                <tr key={s.id}>
                  <td>{istDateTime(s.startsAt)}</td>
                  <td>{istDateTime(s.endsAt)}</td>
                  {isAdmin(me) ? <td>{who}</td> : null}
                  <td><span className={s.status === "open" ? "pill" : s.status === "booked" ? "pill warn" : "pill off"}>{label(s.status)}</span></td>
                  <td>
                    {s.status === "open" || s.status === "blocked" ? (
                      <form className="row">
                        <input type="hidden" name="id" value={s.id} />
                        <button type="submit" formAction={s.status === "open" ? blockSlot : reopenSlot} className="secondary">{s.status === "open" ? "Block" : "Reopen"}</button>
                        <button type="submit" formAction={deleteSlot} className="danger">Delete</button>
                      </form>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
