import { asc } from "drizzle-orm";
import { db } from "@/db";
import { packages, vertical, type Package } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { label, rupees } from "@/lib/format";
import { createPackage, updatePackage } from "./actions";

function PackageFields({ p }: { p?: Package }) {
  return (
    <>
      <label>Name<input name="name" required defaultValue={p?.name} /></label>
      <label>Type
        <select name="vertical" defaultValue={p?.vertical ?? "career"}>
          {vertical.enumValues.map((v) => <option key={v} value={v}>{label(v)}</option>)}
        </select>
      </label>
      <label>Price (₹)<input name="price" type="number" min={0} step="0.01" required defaultValue={p ? p.pricePaise / 100 : undefined} /></label>
      <label>Session length (minutes)<input name="sessionMinutes" type="number" min={5} defaultValue={p?.sessionMinutes ?? ""} /></label>
      <label>Order on page<input name="sortOrder" type="number" min={0} defaultValue={p?.sortOrder ?? 0} /></label>
      <label className="check"><input type="checkbox" name="active" defaultChecked={p?.active ?? false} /> Show on website</label>
      <label className="full">What's included (one per line)<textarea name="inclusions" defaultValue={p?.inclusions.join("\n")} /></label>
      <label className="full">Deliverables (one per line)<textarea name="deliverables" defaultValue={p?.deliverables.join("\n")} /></label>
      <label className="full">Follow-up<input name="followUp" defaultValue={p?.followUp ?? ""} /></label>
    </>
  );
}

export default async function PackagesPage() {
  await requireStaff(["admin"]);
  const rows = await db.select().from(packages).orderBy(asc(packages.vertical), asc(packages.sortOrder));
  return (
    <>
      <h1>Packages and pricing</h1>
      <p className="muted">Prices here are what the website and checkout will use. Changes are saved in the audit log.</p>
      {rows.map((p) => (
        <details key={p.id}>
          <summary>
            {p.name} · {rupees(p.pricePaise)} · <span className="pill">{label(p.vertical)}</span>{" "}
            {p.active ? <span className="pill">On website</span> : <span className="pill off">Hidden</span>}
          </summary>
          <form action={updatePackage} className="form">
            <input type="hidden" name="id" value={p.id} />
            <PackageFields p={p} />
            <div className="full"><button type="submit">Save package</button></div>
          </form>
        </details>
      ))}
      <h2>Add a package</h2>
      <form action={createPackage} className="form">
        <PackageFields />
        <div className="full"><button type="submit">Add package</button></div>
      </form>
    </>
  );
}
