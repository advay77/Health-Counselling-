import "server-only";
import { and, desc, eq, isNotNull } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";

// Blog reads are cached on the server and cleared the moment a post is saved in the admin panel
// (revalidateTag("blog")), so visitors do not hit the database on every page view.
const cacheOptions = { tags: ["blog"], revalidate: 3600 };

const listColumns = {
  slug: blogPosts.slug,
  title: blogPosts.title,
  excerpt: blogPosts.excerpt,
  state: blogPosts.state,
  vertical: blogPosts.vertical,
  coverImageUrl: blogPosts.coverImageUrl,
  publishedAt: blogPosts.publishedAt,
  updatedAt: blogPosts.updatedAt,
};

export const POSTS_PER_PAGE = 12;

/** One page of published posts (newest first), optionally for one state. */
export const publishedPage = unstable_cache(
  async (page: number, state: string | null) => {
    const rows = await db
      .select(listColumns)
      .from(blogPosts)
      .where(and(eq(blogPosts.status, "published"), state ? eq(blogPosts.state, state) : undefined))
      .orderBy(desc(blogPosts.publishedAt))
      .limit(POSTS_PER_PAGE + 1)
      .offset((page - 1) * POSTS_PER_PAGE);
    return { posts: rows.slice(0, POSTS_PER_PAGE), hasNext: rows.length > POSTS_PER_PAGE };
  },
  ["blog-page"],
  cacheOptions,
);

/** States that have at least one published post, for the filter chips. */
export const publishedStates = unstable_cache(
  async () => {
    const rows = await db
      .selectDistinct({ state: blogPosts.state })
      .from(blogPosts)
      .where(and(eq(blogPosts.status, "published"), isNotNull(blogPosts.state)));
    return rows.map((r) => r.state as string).sort();
  },
  ["blog-states"],
  cacheOptions,
);

/** Every published post's address and date, for the sitemap. */
export const allPublishedSlugs = unstable_cache(
  () => db.select({ slug: blogPosts.slug, updatedAt: blogPosts.updatedAt }).from(blogPosts).where(eq(blogPosts.status, "published")),
  ["blog-slugs"],
  cacheOptions,
);

export const postBySlug = unstable_cache(
  async (slug: string) => {
    const [post] = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")))
      .limit(1);
    return post ?? null;
  },
  ["blog-post"],
  cacheOptions,
);

export const readMinutes = (body: string) => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));
export const longDate = (d: Date | string | null) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }) : "";
