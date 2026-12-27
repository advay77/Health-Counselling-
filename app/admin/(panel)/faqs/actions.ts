"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { faqs, testimonials, vertical } from "@/db/schema";
import { audit } from "@/lib/audit";
import { requireStaff } from "@/lib/auth";

const Faq = z.object({
  vertical: z.enum(vertical.enumValues),
  category: z.string().trim().max(80),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(5000),
  sortOrder: z.coerce.number().int().min(0).max(999),
});

function faqValues(form: FormData) {
  const f = Faq.parse(Object.fromEntries(form));
  return { ...f, category: f.category || null, published: form.get("published") === "on" };
}

export async function saveFaq(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = form.get("id");
  const values = faqValues(form);
  if (id) {
    await db.update(faqs).set(values).where(eq(faqs.id, z.uuid().parse(id)));
    await audit(me.id, "update", "faq", String(id), values);
  } else {
    const [row] = await db.insert(faqs).values(values).returning({ id: faqs.id });
    await audit(me.id, "create", "faq", row.id, values);
  }
  revalidatePath("/admin/faqs/");
}

export async function deleteFaq(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  await db.delete(faqs).where(eq(faqs.id, id));
  await audit(me.id, "delete", "faq", id);
  revalidatePath("/admin/faqs/");
}

const Testimonial = z.object({
  vertical: z.enum(vertical.enumValues),
  name: z.string().trim().min(2).max(100),
  detail: z.string().trim().max(150),
  quote: z.string().trim().min(10).max(1500),
});

export async function saveTestimonial(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = form.get("id");
  const t = Testimonial.parse(Object.fromEntries(form));
  const consentOnFile = form.get("consentOnFile") === "on";
  // Publishing needs written consent on file, so the site only shows real, permitted testimonials.
  const values = { ...t, detail: t.detail || null, consentOnFile, published: consentOnFile && form.get("published") === "on" };
  if (id) {
    await db.update(testimonials).set(values).where(eq(testimonials.id, z.uuid().parse(id)));
    await audit(me.id, "update", "testimonial", String(id), values);
  } else {
    const [row] = await db.insert(testimonials).values(values).returning({ id: testimonials.id });
    await audit(me.id, "create", "testimonial", row.id, values);
  }
  revalidatePath("/admin/testimonials/");
}

export async function deleteTestimonial(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  await db.delete(testimonials).where(eq(testimonials.id, id));
  await audit(me.id, "delete", "testimonial", id);
  revalidatePath("/admin/testimonials/");
}
