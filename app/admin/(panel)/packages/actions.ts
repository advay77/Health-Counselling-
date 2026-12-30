"use server";

import { eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { packages, vertical } from "@/db/schema";
import { audit } from "@/lib/audit";
import { requireStaff } from "@/lib/auth";

const lines = (v: FormDataEntryValue | null) =>
  String(v ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

const Fields = z.object({
  name: z.string().trim().min(2).max(120),
  vertical: z.enum(vertical.enumValues),
  price: z.coerce.number().min(0).max(10_000_000),
  sessionMinutes: z.union([z.literal(""), z.coerce.number().int().min(5).max(600)]),
  followUp: z.string().max(1000),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

function parse(form: FormData) {
  const f = Fields.parse({
    name: form.get("name"),
    vertical: form.get("vertical"),
    price: form.get("price"),
    sessionMinutes: form.get("sessionMinutes") ?? "",
    followUp: form.get("followUp") ?? "",
    sortOrder: form.get("sortOrder") ?? 0,
  });
  return {
    name: f.name,
    vertical: f.vertical,
    pricePaise: Math.round(f.price * 100),
    sessionMinutes: f.sessionMinutes === "" ? null : f.sessionMinutes,
    followUp: f.followUp.trim() || null,
    sortOrder: f.sortOrder,
    inclusions: lines(form.get("inclusions")),
    deliverables: lines(form.get("deliverables")),
    active: form.get("active") === "on",
  };
}

export async function createPackage(form: FormData) {
  const me = await requireStaff(["admin"]);
  const values = parse(form);
  const slug = `${values.vertical}-${values.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  const [row] = await db.insert(packages).values({ ...values, slug }).returning({ id: packages.id });
  await audit(me.id, "create", "package", row.id, values);
  revalidatePath("/admin/packages/");
  revalidateTag("packages");
}

export async function updatePackage(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  const values = parse(form);
  await db.update(packages).set(values).where(eq(packages.id, id));
  await audit(me.id, "update", "package", id, values);
  revalidatePath("/admin/packages/");
  revalidateTag("packages");
}
