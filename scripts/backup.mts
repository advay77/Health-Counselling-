// Saves every table as JSON in backups/<date-time>/ on this computer. The folder is git-ignored
// because it holds students' personal data: keep it somewhere private.
//   npm run db:backup
import { mkdirSync, writeFileSync } from "node:fs";
import postgres from "postgres";

const sql = postgres(process.env.POSTGRES_URL_NON_POOLING!, { max: 1 });
const tables = ["staff", "packages", "enquiries", "availability_slots", "bookings", "payments", "blog_posts", "faqs", "testimonials", "outbox", "audit_log"];
const dir = `backups/${new Date().toISOString().replace(/[:.]/g, "-")}`;
mkdirSync(dir, { recursive: true });
for (const t of tables) {
  const rows = await sql`select * from ${sql(t)}`;
  writeFileSync(`${dir}/${t}.json`, JSON.stringify(rows, null, 2));
  console.log(`${t}: ${rows.length} rows`);
}
await sql.end();
console.log(`Saved to ${dir}`);
