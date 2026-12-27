"use server";

import { and, eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { availabilitySlots } from "@/db/schema";
import { audit } from "@/lib/audit";
import { isAdmin, requireStaff } from "@/lib/auth";

const AddSlots = z.object({
  counsellorId: z.uuid().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  start: z.string().regex(/^\d{2}:\d{2}$/),
  minutes: z.coerce.number().int().min(15).max(240),
  count: z.coerce.number().int().min(1).max(12),
});

/** Adds one or more back-to-back slots. Times are entered in IST. */
export async function addSlots(form: FormData) {
  const me = await requireStaff();
  const f = AddSlots.parse(Object.fromEntries(form));
  // Counsellors add their own time; admins can add time for anyone.
  const counsellorId = isAdmin(me) && f.counsellorId ? f.counsellorId : me.id;
  const first = new Date(`${f.date}T${f.start}:00+05:30`);
  if (first.getTime() < Date.now()) throw new Error("That time has already passed.");
  const rows = Array.from({ length: f.count }, (_, i) => {
    const startsAt = new Date(first.getTime() + i * f.minutes * 60_000);
    return { counsellorId, startsAt, endsAt: new Date(startsAt.getTime() + f.minutes * 60_000) };
  });
  const added = await db.insert(availabilitySlots).values(rows).onConflictDoNothing().returning({ id: availabilitySlots.id });
  await audit(me.id, "create", "availability", null, { counsellorId, slots: added.length });
  revalidatePath("/admin/availability/");
}

/** Removes or blocks slots nobody has booked. Booked slots are changed from the booking instead. */
async function changeSlot(form: FormData, op: "delete" | "block" | "open") {
  const me = await requireStaff();
  const id = z.uuid().parse(form.get("id"));
  const scope = and(
    eq(availabilitySlots.id, id),
    inArray(availabilitySlots.status, ["open", "blocked"]),
    isAdmin(me) ? undefined : eq(availabilitySlots.counsellorId, me.id),
  );
  if (op === "delete") await db.delete(availabilitySlots).where(scope);
  else await db.update(availabilitySlots).set({ status: op === "block" ? "blocked" : "open" }).where(scope);
  await audit(me.id, op, "availability", id);
  revalidatePath("/admin/availability/");
}

export async function blockSlot(form: FormData) {
  await changeSlot(form, "block");
}
export async function reopenSlot(form: FormData) {
  await changeSlot(form, "open");
}
export async function deleteSlot(form: FormData) {
  await changeSlot(form, "delete");
}
