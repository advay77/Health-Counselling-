import Link from "next/link";
import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, enquiryStatus, staff, vertical } from "@/db/schema";
import { isAdmin, requireStaff } from "@/lib/auth";
import { Pager, pageFrom } from "@/components/Pager";
import { istDateTime, label } from "@/lib/format";

type Search = { status?: string; vertical?: string; q?: string; page?: string };
const PER_PAGE = 50;

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<Search> }) {
  const me = await requireStaff();
  const sp = await searchParams;
  const where: SQL[] = [];
  if (!isAdmin(me)) where.push(eq(enquiries.assignedToId, me.id));
  if (sp.status && (enquiryStatus.enumValues as readonly string[]).includes(sp.status)) where.push(eq(enquiries.status, sp.status as (typeof enquiryStatus.enumValues)[number]));
  if (sp.vertical && (vertical.enumValues as readonly string[]).includes(sp.vertical)) where.push(eq(enquiries.vertical, sp.vertical as (typeof vertical.enumValues)[number]));
  const q = sp.q?.trim();
  if (q) {
    const like = `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
    where.push(or(ilike(enquiries.studentName, like), ilike(enquiries.studentPhone, like), ilike(enquiries.email, like), ilike(enquiries.reference, like))!);
  }

  const page = pageFrom(sp.page);
  const fetched = await db
    .select({ e: enquiries, assignee: staff.name })
    .from(enquiries)
    .leftJoin(staff, eq(staff.id, enquiries.assignedToId))
    .where(and(...where))
    .orderBy(desc(enquiries.createdAt))
    .limit(PER_PAGE + 1)
    .offset((page - 1) * PER_PAGE);
  const rows = fetched.slice(0, PER_PAGE);

  return (
    <>
      <h1>Enquiries</h1>
      <form className="row" style={{ marginBottom: 16 }}>
        <label>Search<input name="q" defaultValue={q} placeholder="Name, phone, email or reference" /></label>
        <label>Status
          <select name="status" defaultValue={sp.status ?? ""}>
            <option value="">All</option>
            {enquiryStatus.enumValues.map((s) => <option key={s} value={s}>{label(s)}</option>)}
          </select>
        </label>
        <label>Type
          <select name="vertical" defaultValue={sp.vertical ?? ""}>
            <option value="">All</option>
            {vertical.enumValues.map((v) => <option key={v} value={v}>{label(v)}</option>)}
          </select>
        </label>
        <button type="submit">Filter</button>
      </form>
      {rows.length === 0 ? (
        <div className="empty">
          <strong>{q || sp.status || sp.vertical ? "No enquiries match these filters." : "No enquiries yet."}</strong>
          <span>{q || sp.status || sp.vertical ? <Link href="/admin/enquiries/">Clear filters</Link> : "New enquiries from the website form show up here."}</span>
        </div>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Reference</th><th>Student</th><th>Phone</th><th>Type</th><th>Status</th><th>Assigned to</th><th>Received</th></tr></thead>
            <tbody>
              {rows.map(({ e, assignee }) => (
                <tr key={e.id}>
                  <td><Link href={`/admin/enquiries/${e.id}/`}>{e.reference}</Link></td>
                  <td>{e.studentName}</td>
                  <td>{e.studentPhone}</td>
                  <td>{label(e.vertical)}</td>
                  <td><span className={e.status === "new" ? "pill warn" : "pill"}>{label(e.status)}</span></td>
                  <td>{assignee ?? <span className="muted">—</span>}</td>
                  <td>{istDateTime(e.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager path="/admin/enquiries/" params={sp} page={page} hasNext={fetched.length > PER_PAGE} />
    </>
  );
}
