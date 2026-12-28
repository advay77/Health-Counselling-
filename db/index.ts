import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// POSTGRES_URL is Supabase's transaction pooler (port 6543), which suits serverless functions.
// The pooler does not support prepared statements, so they are turned off.
const url = process.env.POSTGRES_URL;
if (!url) throw new Error("POSTGRES_URL is not set. Run `vercel env pull .env.local`.");

const globalForDb = globalThis as unknown as { pg?: ReturnType<typeof postgres> };
const client = globalForDb.pg ?? postgres(url, {
    prepare: false,
    max: 5,
    // Give up quickly instead of hanging a request when the database is unreachable.
    connect_timeout: 10,
    idle_timeout: 20,
    max_lifetime: 60 * 30,
  });
if (process.env.NODE_ENV !== "production") globalForDb.pg = client;

export const db = drizzle(client, { schema });
export { schema };
