// Adds a staff member (or re-issues their link) and prints a one-time link to set a password.
// Use it once to create the first admin; after that, add people from Admin → Staff.
//
//   npm run staff:invite -- you@example.com "Your Name" admin
//   npm run staff:invite -- you@example.com "Your Name" admin --site http://localhost:3000
import { createClient } from "@supabase/supabase-js";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { staff } from "../db/schema";

const args = process.argv.slice(2);
const siteIdx = args.indexOf("--site");
const site = siteIdx >= 0 ? args.splice(siteIdx, 2)[1] : process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aatryecounselling.in";
const [rawEmail, name, role = "admin"] = args;
const email = rawEmail?.trim().toLowerCase();
if (!email || !name || !["admin", "counsellor"].includes(role)) {
  console.error('Usage: npm run staff:invite -- <email> "<name>" [admin|counsellor] [--site <url>]');
  process.exit(1);
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { autoRefreshToken: false, persistSession: false },
});
let type: "invite" | "recovery" = "invite";
let res = await supabase.auth.admin.generateLink({ type, email });
if (res.error && /already|registered|exists/i.test(res.error.message)) {
  type = "recovery";
  res = await supabase.auth.admin.generateLink({ type, email });
}
if (res.error || !res.data.properties?.hashed_token) throw new Error(res.error?.message ?? "Could not create the link.");

const client = postgres(process.env.POSTGRES_URL_NON_POOLING!, { max: 1 });
await drizzle(client)
  .insert(staff)
  .values({ email, name, role: role as "admin" | "counsellor", authUserId: res.data.user.id })
  .onConflictDoUpdate({ target: staff.email, set: { name, role: role as "admin" | "counsellor", authUserId: res.data.user.id, active: true } });
await client.end();

const params = new URLSearchParams({ token_hash: res.data.properties.hashed_token, type, next: "/admin/set-password/" });
console.log(`\n${name} <${email}> is ${role}. Open this link once to set a password (it expires):\n`);
console.log(`${site.replace(/\/$/, "")}/admin/auth/confirm/?${params}\n`);
