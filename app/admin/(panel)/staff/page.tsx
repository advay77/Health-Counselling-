import { asc } from "drizzle-orm";
import { db } from "@/db";
import { staff } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { updateStaff } from "./actions";
import { AddStaffForm, ReissueLinkForm } from "./LinkForms";

export default async function StaffPage() {
  const me = await requireStaff(["admin"]);
  const rows = await db.select().from(staff).orderBy(asc(staff.name));
  return (
    <>
      <h1>Staff and counsellors</h1>
      <p className="muted">Admins see everything. Counsellors see only the enquiries and bookings assigned to them.</p>
      {rows.map((s) => (
        <details key={s.id}>
          <summary>
            {s.name} · {s.email} · <span className="pill">{s.role === "admin" ? "Admin" : "Counsellor"}</span>{" "}
            {s.active ? null : <span className="pill off">Inactive</span>} {s.authUserId ? null : <span className="pill warn">Not signed in yet</span>}
          </summary>
          <form action={updateStaff} className="form">
            <input type="hidden" name="id" value={s.id} />
            <label>Name<input name="name" required defaultValue={s.name} /></label>
            <label>Role
              <select name="role" defaultValue={s.role} disabled={s.id === me.id}>
                <option value="counsellor">Counsellor</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            {s.id === me.id ? <input type="hidden" name="role" value="admin" /> : null}
            <label>Phone<input name="phone" defaultValue={s.phone ?? ""} /></label>
            <label className="check"><input type="checkbox" name="active" defaultChecked={s.active} disabled={s.id === me.id} /> Can sign in</label>
            {s.id === me.id ? <input type="hidden" name="active" value="on" /> : null}
            <label className="full">Languages (comma separated)<input name="languages" defaultValue={s.languages.join(", ")} /></label>
            <label className="full">Specialisations (comma separated)<input name="specialisations" defaultValue={s.specialisations.join(", ")} /></label>
            <label className="full">Short bio<textarea name="bio" defaultValue={s.bio ?? ""} /></label>
            <div className="full"><button type="submit">Save</button></div>
          </form>
          <ReissueLinkForm id={s.id} />
        </details>
      ))}
      <h2>Add someone</h2>
      <AddStaffForm />
    </>
  );
}
