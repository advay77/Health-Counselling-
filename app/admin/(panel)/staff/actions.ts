"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { staff, staffRole } from "@/db/schema";
import { audit } from "@/lib/audit";
import { requireStaff } from "@/lib/auth";
import { makeAccessLink } from "@/lib/invite";
import { siteUrl } from "@/lib/site-url";

export type LinkState = { link?: string; error?: string; who?: string };

const list = (v: FormDataEntryValue | null) =>
  String(v ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

/** Adds a staff member and returns a one-time link for them to set a password. */
export async function addStaff(_prev: LinkState, form: FormData): Promise<LinkState> {
  const me = await requireStaff(["admin"]);
  const parsed = z
    .object({ email: z.email(), name: z.string().trim().min(2).max(100), role: z.enum(staffRole.enumValues) })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "Enter a valid name and email." };
  const { email, name, role } = parsed.data;
  try {
    const { authUserId, link } = await makeAccessLink(email.toLowerCase(), await siteUrl());
    const [row] = await db
      .insert(staff)
      .values({ email: email.toLowerCase(), name, role, authUserId })
      .onConflictDoUpdate({ target: staff.email, set: { name, role, authUserId, active: true } })
      .returning({ id: staff.id });
    await audit(me.id, "create", "staff", row.id, { email, name, role });
    revalidatePath("/admin/staff/");
    return { link, who: name };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Could not add this person." };
  }
}

/** New sign-in link for someone who lost theirs or forgot their password. */
export async function reissueLink(_prev: LinkState, form: FormData): Promise<LinkState> {
  await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  const [s] = await db.select().from(staff).where(eq(staff.id, id));
  if (!s) return { error: "Not found." };
  try {
    const { link } = await makeAccessLink(s.email, await siteUrl());
    return { link, who: s.name };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Could not create the link." };
  }
}

export async function updateStaff(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  const role = z.enum(staffRole.enumValues).parse(form.get("role"));
  const active = form.get("active") === "on";
  // An admin cannot lock themselves out.
  if (id === me.id && (!active || role !== "admin")) throw new Error("You cannot remove your own admin access.");
  const values = {
    name: z.string().trim().min(2).max(100).parse(form.get("name")),
    role,
    active,
    phone: String(form.get("phone") ?? "").trim() || null,
    bio: String(form.get("bio") ?? "").trim() || null,
    languages: list(form.get("languages")),
    specialisations: list(form.get("specialisations")),
  };
  await db.update(staff).set(values).where(eq(staff.id, id));
  await audit(me.id, "update", "staff", id, values);
  revalidatePath("/admin/staff/");
}
