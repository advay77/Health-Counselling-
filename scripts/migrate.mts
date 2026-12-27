// Applies the SQL files in db/migrations to the database in POSTGRES_URL_NON_POOLING.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const url = process.env.POSTGRES_URL_NON_POOLING;
if (!url) throw new Error("POSTGRES_URL_NON_POOLING is not set. Run `vercel env pull .env.local`.");

const client = postgres(url, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: "db/migrations" });
await client.end();
console.log("Migrations applied.");
