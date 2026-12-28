import "server-only";
import { createHash } from "node:crypto";
import { lt, sql } from "drizzle-orm";
import { db } from "@/db";
import { rateLimits } from "@/db/schema";
import { log } from "@/lib/log";

/** The visitor's IP as Vercel reports it. */
export function clientIp(headers: Headers) {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

// The IP is hashed with a server secret, so the table never holds a readable IP address.
function hashKey(rule: string, id: string) {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  return createHash("sha256").update(`${rule}:${id}:${salt}`).digest("base64url").slice(0, 32);
}

/**
 * Counts one request for `id` under `rule` and says whether it is still within `limit` per window.
 * Stored in Postgres, so every server instance shares the same count. If the database cannot be
 * reached the request is allowed: the endpoint will fail on its own write anyway.
 */
export async function rateLimit(rule: string, id: string, limit: number, windowSeconds: number) {
  const windowMs = windowSeconds * 1000;
  const windowStart = new Date(Math.floor(Date.now() / windowMs) * windowMs);
  try {
    const [row] = await db
      .insert(rateLimits)
      .values({ key: hashKey(rule, id), windowStart, count: 1 })
      .onConflictDoUpdate({ target: [rateLimits.key, rateLimits.windowStart], set: { count: sql`${rateLimits.count} + 1` } })
      .returning({ count: rateLimits.count });
    // Now and then, drop windows older than two days.
    if (Math.random() < 0.02) await db.delete(rateLimits).where(lt(rateLimits.windowStart, new Date(Date.now() - 2 * 86400_000)));
    const ok = row.count <= limit;
    if (!ok) log.warn("rate_limited", { rule, count: row.count, limit });
    return { ok, retryAfter: Math.ceil((windowStart.getTime() + windowMs - Date.now()) / 1000) };
  } catch (error) {
    log.error("rate_limit_failed", { rule, error });
    return { ok: true, retryAfter: 0 };
  }
}
