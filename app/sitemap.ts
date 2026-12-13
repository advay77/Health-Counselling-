import type { MetadataRoute } from "next";

const base = "https://www.aatryecounselling.in";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/courses", "/about", "/contact", "/privacy-policy", "/terms-of-service", "/payment-terms"];
  return paths.map((path) => ({
    url: `${base}${path}/`,
    lastModified: new Date("2026-12-13"),
    changeFrequency: path === "" || path === "/contact" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" || path === "/contact" ? 0.8 : 0.6,
  }));
}
