import type { MetadataRoute } from "next";
import { allPublishedSlugs } from "@/lib/blog";

const base = "https://www.aatryecounselling.in";

// Rebuilt every hour, and straight away when a post is saved in the admin panel.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["", "/services", "/career-counselling", "/courses", "/blog", "/about", "/contact", "/privacy-policy", "/terms-of-service", "/payment-terms"];
  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${base}${path}/`,
    lastModified: new Date("2026-12-27"),
    changeFrequency: path === "" || path === "/contact" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" || path === "/contact" ? 0.8 : 0.6,
  }));
  // If the database cannot be reached, still serve the fixed pages.
  const posts = await allPublishedSlugs().catch(() => []);
  return [
    ...pages,
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}/`, lastModified: new Date(p.updatedAt), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
