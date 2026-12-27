// Inserts the starting packages. Safe to run more than once: existing slugs are left untouched,
// so prices edited in the admin panel are never overwritten.
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { packages } from "../db/schema";
import { packages as medicalPackages } from "../lib/data";

const url = process.env.POSTGRES_URL_NON_POOLING;
if (!url) throw new Error("POSTGRES_URL_NON_POOLING is not set. Run `vercel env pull .env.local`.");

const toPaise = (price: string) => Number(price.replace(/[^\d]/g, "")) * 100;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const rows = [
  // Current NEET UG/PG packages, as published on the site today.
  ...medicalPackages.map((p, i) => ({
    slug: `medical-${slugify(p.name)}`,
    vertical: "medical" as const,
    name: p.name,
    pricePaise: toPaise(p.price),
    inclusions: p.pts,
    sortOrder: i + 1,
  })),
  // Career counselling packages from the client brief. Prices are provisional; inclusions,
  // session length and deliverables are left blank until AATRYE confirms them. Inactive until then.
  { slug: "career-clarity-session", vertical: "career" as const, name: "Career Clarity Session", pricePaise: 699_00, sortOrder: 1, active: false },
  { slug: "career-personalised-roadmap", vertical: "career" as const, name: "Personalized Career Roadmap", pricePaise: 2_499_00, sortOrder: 2, active: false },
  { slug: "career-complete-planning", vertical: "career" as const, name: "Complete Career Planning", pricePaise: 5_999_00, sortOrder: 3, active: false },
];

const client = postgres(url, { max: 1 });
const db = drizzle(client);
const inserted = await db.insert(packages).values(rows).onConflictDoNothing({ target: packages.slug }).returning({ slug: packages.slug });
await client.end();
console.log(`Packages added: ${inserted.length} (of ${rows.length}; the rest already existed).`);
