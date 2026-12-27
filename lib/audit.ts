import "server-only";
import { db } from "@/db";
import { auditLog } from "@/db/schema";

export async function audit(actorId: string, action: string, entity: string, entityId: string | null, changes?: unknown) {
  await db.insert(auditLog).values({ actorId, action, entity, entityId, changes: changes ?? null });
}
