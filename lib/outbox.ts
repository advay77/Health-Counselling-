import "server-only";
import { createHmac } from "node:crypto";
import { and, asc, eq, inArray, lte, sql } from "drizzle-orm";
import { db } from "@/db";
import { outbox } from "@/db/schema";
import { log } from "@/lib/log";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

const MAX_ATTEMPTS = 8;

/** Queue an event for n8n. Pass the transaction that made the change so both commit together. */
export async function enqueue(tx: Tx | typeof db, event: string, payload: Record<string, unknown>) {
  const [row] = await tx.insert(outbox).values({ event, payload }).returning({ id: outbox.id });
  return row.id;
}

/**
 * Sends events that are due to the n8n webhook. Each request carries the event id (n8n can use it
 * to ignore repeats) and an HMAC signature of the body made with N8N_WEBHOOK_SECRET, so n8n can
 * reject anything that did not come from this site. Failures are retried with growing gaps.
 * Without N8N_WEBHOOK_URL set, events simply wait.
 */
export async function deliverDue(limit = 20) {
  const url = process.env.N8N_WEBHOOK_URL;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!url || !secret) return { sent: 0, failed: 0, skipped: "N8N_WEBHOOK_URL or N8N_WEBHOOK_SECRET is not set" };

  let sent = 0;
  let failed = 0;
  await db.transaction(async (tx) => {
    // SKIP LOCKED: two runs at the same time never send the same event twice.
    const due = await tx
      .select()
      .from(outbox)
      .where(and(eq(outbox.status, "pending"), lte(outbox.nextAttemptAt, new Date())))
      .orderBy(asc(outbox.createdAt))
      .limit(limit)
      .for("update", { skipLocked: true });

    for (const ev of due) {
      const body = JSON.stringify({ id: ev.id, event: ev.event, createdAt: ev.createdAt, data: ev.payload });
      const signature = createHmac("sha256", secret).update(body).digest("hex");
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Aatrye-Event-Id": ev.id, "X-Aatrye-Signature": `sha256=${signature}` },
          body,
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error(`n8n answered HTTP ${res.status}`);
        await tx.update(outbox).set({ status: "sent", sentAt: new Date(), attempts: ev.attempts + 1, lastError: null }).where(eq(outbox.id, ev.id));
        sent++;
      } catch (err) {
        const attempts = ev.attempts + 1;
        const waitMinutes = Math.min(2 ** attempts, 240);
        await tx
          .update(outbox)
          .set({
            attempts,
            lastError: err instanceof Error ? err.message.slice(0, 500) : "Unknown error",
            status: attempts >= MAX_ATTEMPTS ? "failed" : "pending",
            nextAttemptAt: new Date(Date.now() + waitMinutes * 60_000),
          })
          .where(eq(outbox.id, ev.id));
        failed++;
        log.warn("outbox_send_failed", { eventId: ev.id, event: ev.event, attempts, error: err });
        // n8n is down or erroring: stop this run instead of waiting on every remaining event.
        // They stay pending and are tried again on the next run.
        break;
      }
    }
  });
  return { sent, failed };
}

/** Puts failed events back in the queue (from the Automation page). */
export async function requeueFailed() {
  await db
    .update(outbox)
    .set({ status: "pending", attempts: 0, nextAttemptAt: sql`now()` })
    .where(inArray(outbox.status, ["failed"]));
}
