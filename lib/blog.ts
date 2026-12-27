import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";

export const publishedPosts = cache((state?: string) =>
  db
    .select({ slug: blogPosts.slug, title: blogPosts.title, excerpt: blogPosts.excerpt, state: blogPosts.state, vertical: blogPosts.vertical, coverImageUrl: blogPosts.coverImageUrl, publishedAt: blogPosts.publishedAt, updatedAt: blogPosts.updatedAt })
    .from(blogPosts)
    .where(and(eq(blogPosts.status, "published"), state ? eq(blogPosts.state, state) : undefined))
    .orderBy(desc(blogPosts.publishedAt)),
);

export const postBySlug = cache(async (slug: string) => {
  const [post] = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")))
    .limit(1);
  return post ?? null;
});

export const readMinutes = (body: string) => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));
export const longDate = (d: Date | null) => (d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "");
