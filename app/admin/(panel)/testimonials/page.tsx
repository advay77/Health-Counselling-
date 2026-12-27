import { desc } from "drizzle-orm";
import { db } from "@/db";
import { testimonials, vertical } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { label } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "../faqs/actions";

type T = typeof testimonials.$inferSelect;

function Fields({ t }: { t?: T }) {
  return (
    <>
      <label>Type
        <select name="vertical" defaultValue={t?.vertical ?? "career"}>
          {vertical.enumValues.map((v) => <option key={v} value={v}>{label(v)}</option>)}
        </select>
      </label>
      <label>Name<input name="name" required defaultValue={t?.name} /></label>
      <label>Detail<input name="detail" placeholder="Parent of a Class 12 student" defaultValue={t?.detail ?? ""} /></label>
      <label className="full">Quote<textarea name="quote" required defaultValue={t?.quote} /></label>
      <label className="check"><input type="checkbox" name="consentOnFile" defaultChecked={t?.consentOnFile ?? false} /> We have their written permission to publish this</label>
      <label className="check"><input type="checkbox" name="published" defaultChecked={t?.published ?? false} /> Show on website</label>
    </>
  );
}

export default async function TestimonialsPage() {
  await requireStaff(["admin"]);
  const rows = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  return (
    <>
      <h1>Testimonials</h1>
      <p className="note">Publish only real testimonials from students or parents who agreed in writing. A testimonial without consent on file stays hidden.</p>
      {rows.map((t) => (
        <details key={t.id}>
          <summary>{t.name} · <span className="pill">{label(t.vertical)}</span> {t.published ? null : <span className="pill off">Hidden</span>}</summary>
          <form action={saveTestimonial} className="form">
            <input type="hidden" name="id" value={t.id} />
            <Fields t={t} />
            <div className="full"><button type="submit">Save</button></div>
          </form>
          <form action={deleteTestimonial}><input type="hidden" name="id" value={t.id} /><button type="submit" className="danger">Delete</button></form>
        </details>
      ))}
      <h2>Add a testimonial</h2>
      <form action={saveTestimonial} className="form">
        <Fields />
        <div className="full"><button type="submit">Add testimonial</button></div>
      </form>
    </>
  );
}
