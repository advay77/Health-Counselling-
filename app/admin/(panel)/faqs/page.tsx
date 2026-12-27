import { asc } from "drizzle-orm";
import { db } from "@/db";
import { faqs, vertical, type Enquiry } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { label } from "@/lib/format";
import { deleteFaq, saveFaq } from "./actions";

type Faq = typeof faqs.$inferSelect;

function Fields({ f }: { f?: Faq }) {
  return (
    <>
      <label>Type
        <select name="vertical" defaultValue={f?.vertical ?? ("career" satisfies Enquiry["vertical"])}>
          {vertical.enumValues.map((v) => <option key={v} value={v}>{label(v)}</option>)}
        </select>
      </label>
      <label>Category<input name="category" placeholder="Payments, Sessions…" defaultValue={f?.category ?? ""} /></label>
      <label>Order<input name="sortOrder" type="number" min={0} defaultValue={f?.sortOrder ?? 0} /></label>
      <label className="check"><input type="checkbox" name="published" defaultChecked={f?.published ?? false} /> Show on website</label>
      <label className="full">Question<input name="question" required defaultValue={f?.question} /></label>
      <label className="full">Answer<textarea name="answer" required defaultValue={f?.answer} /></label>
    </>
  );
}

export default async function FaqsPage() {
  await requireStaff(["admin"]);
  const rows = await db.select().from(faqs).orderBy(asc(faqs.vertical), asc(faqs.sortOrder));
  return (
    <>
      <h1>FAQs</h1>
      <p className="muted">The existing NEET FAQs on the contact page still come from the code; FAQs added here are for the new pages.</p>
      {rows.map((f) => (
        <details key={f.id}>
          <summary>{f.question} · <span className="pill">{label(f.vertical)}</span> {f.published ? null : <span className="pill off">Hidden</span>}</summary>
          <form action={saveFaq} className="form">
            <input type="hidden" name="id" value={f.id} />
            <Fields f={f} />
            <div className="full row"><button type="submit">Save</button></div>
          </form>
          <form action={deleteFaq}><input type="hidden" name="id" value={f.id} /><button type="submit" className="danger">Delete</button></form>
        </details>
      ))}
      <h2>Add a FAQ</h2>
      <form action={saveFaq} className="form">
        <Fields />
        <div className="full"><button type="submit">Add FAQ</button></div>
      </form>
    </>
  );
}
