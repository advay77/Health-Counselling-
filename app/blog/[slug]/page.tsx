import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogBody } from "@/components/BlogBody";
import { PageShell } from "@/components/PageShell";
import { longDate, postBySlug, readMinutes } from "@/lib/blog";
import { display } from "@/lib/data";

// Pages are built on first visit and refreshed when a post is saved in the admin panel.
export const revalidate = 3600;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await postBySlug((await params).slug);
  if (!post) return {};
  const description = post.excerpt ?? post.body.replace(/[#*_>`|\[\]()-]/g, " ").replace(/\s+/g, " ").trim().slice(0, 155);
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { type: "article", title: post.title, description, publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined, images: post.coverImageUrl ? [post.coverImageUrl] : undefined },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await postBySlug((await params).slug);
  if (!post) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt ?? undefined,
    datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
    dateModified: new Date(post.updatedAt).toISOString(),
    image: post.coverImageUrl ?? undefined,
    author: { "@type": "Organization", name: "Aatrye Counselling" },
    publisher: { "@type": "Organization", name: "Aatrye Counselling", logo: { "@type": "ImageObject", url: "https://www.aatryecounselling.in/logo.webp" } },
    mainEntityOfPage: `https://www.aatryecounselling.in/blog/${post.slug}/`,
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(32px, 5vw, 64px) 20px 80px" }}>
        <Link href={post.state ? `/blog/?state=${encodeURIComponent(post.state)}` : "/blog/"} style={{ color: "#0D9488", fontWeight: 700, textDecoration: "none", fontSize: 14 }}>
          ← {post.state ? `${post.state} guides` : "All guides"}
        </Link>
        <h1 style={{ margin: "18px 0 0", fontFamily: display, fontSize: "clamp(32px, 4.4vw, 52px)", lineHeight: 1.08, fontWeight: 800, letterSpacing: -1 }}>{post.title}</h1>
        <p style={{ margin: "14px 0 28px", color: "#6B7F7B", fontSize: 14 }}>
          {longDate(post.publishedAt)} · {readMinutes(post.body)} min read{post.state ? ` · ${post.state}` : ""}
        </p>
        {post.coverImageUrl ? <img src={post.coverImageUrl} alt="" width={1280} height={720} fetchPriority="high" style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 20, marginBottom: 28 }} /> : null}
        <BlogBody markdown={post.body} />
        <div style={{ marginTop: 40, background: "#0B2E2C", color: "#FFFFFF", borderRadius: 24, padding: "24px 26px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: display, fontSize: 22, fontWeight: 800 }}>Need help with your choice list?</span>
          <Link href="/contact/" className="btn shine" style={{ background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "14px 22px", borderRadius: 999 }}>Book a free call →</Link>
        </div>
      </article>
    </PageShell>
  );
}
