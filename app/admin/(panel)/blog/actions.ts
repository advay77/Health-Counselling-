"use server";

import { and, eq, ne } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { blogPosts, vertical } from "@/db/schema";
import { audit } from "@/lib/audit";
import { requireStaff } from "@/lib/auth";

export type SaveState = { error?: string };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);

const Post = z.object({
  id: z.union([z.uuid(), z.literal("")]),
  title: z.string().trim().min(5, "Title is too short").max(150),
  slug: z.string().trim().max(80),
  vertical: z.enum(vertical.enumValues),
  state: z.string().trim().max(60),
  excerpt: z.string().trim().max(300),
  coverImageUrl: z.union([z.literal(""), z.url().startsWith("https://", "Use an https:// image link")]),
  body: z.string().max(60_000),
  intent: z.enum(["draft", "publish", "unpublish"]),
});

export async function saveBlogPost(_prev: SaveState, form: FormData): Promise<SaveState> {
  const me = await requireStaff(["admin"]);
  const parsed = Post.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check the form." };
  const p = parsed.data;
  if (p.intent === "publish" && p.body.trim().length < 300) return { error: "The post is too short to publish." };

  // Unique, readable URL: the title by default, with -2, -3… if it is already taken.
  const base = slugify(p.slug || p.title) || "post";
  let slug = base;
  for (let n = 2; ; n++) {
    const [taken] = await db
      .select({ id: blogPosts.id })
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), p.id ? ne(blogPosts.id, p.id) : undefined))
      .limit(1);
    if (!taken) break;
    slug = `${base}-${n}`;
  }

  const [existing] = p.id ? await db.select().from(blogPosts).where(eq(blogPosts.id, p.id)).limit(1) : [];
  const status = p.intent === "publish" ? "published" : p.intent === "unpublish" ? "draft" : (existing?.status ?? "draft");
  const values = {
    title: p.title,
    slug,
    vertical: p.vertical,
    state: p.state || null,
    excerpt: p.excerpt || null,
    coverImageUrl: p.coverImageUrl || null,
    body: p.body,
    status,
    publishedAt: status === "published" ? (existing?.publishedAt ?? new Date()) : existing?.publishedAt ?? null,
  } as const;

  let id = p.id;
  if (existing) {
    await db.update(blogPosts).set(values).where(eq(blogPosts.id, existing.id));
  } else {
    const [row] = await db.insert(blogPosts).values({ ...values, authorId: me.id }).returning({ id: blogPosts.id });
    id = row.id;
  }
  await audit(me.id, existing ? "update" : "create", "blog_post", id, { title: values.title, slug, status });

  revalidateTag("blog");
  revalidatePath("/blog/");
  revalidatePath(`/blog/${slug}/`);
  if (existing && existing.slug !== slug) revalidatePath(`/blog/${existing.slug}/`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/blog/");
  redirect(`/admin/blog/${id}/?saved=${status}`);
}

export async function deleteBlogPost(form: FormData) {
  const me = await requireStaff(["admin"]);
  const id = z.uuid().parse(form.get("id"));
  const [row] = await db.delete(blogPosts).where(eq(blogPosts.id, id)).returning({ slug: blogPosts.slug });
  await audit(me.id, "delete", "blog_post", id);
  revalidateTag("blog");
  revalidatePath("/blog/");
  if (row) revalidatePath(`/blog/${row.slug}/`);
  redirect("/admin/blog/");
}
