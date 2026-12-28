import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Pager, pageFrom } from "@/components/Pager";
import { longDate, publishedPage, publishedStates } from "@/lib/blog";
import { display } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog: NEET counselling guides by state",
  description: "State-wise NEET UG and PG counselling guides: quotas, eligibility, documents, fees and important rules, from Aatrye Counselling.",
  alternates: { canonical: "/blog/" },
};

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ state?: string; page?: string }> }) {
  const sp = await searchParams;
  const state = sp.state?.slice(0, 60);
  const page = pageFrom(sp.page);
  const [{ posts, hasNext }, states] = await Promise.all([publishedPage(page, state ?? null), publishedStates()]);

  return (
    <PageShell>
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(40px, 6vw, 80px) 20px" }}>
        <p className="rise" style={{ margin: "0 0 12px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>Blog</p>
        <h1 className="rise d1" style={{ margin: 0, fontFamily: display, fontSize: "clamp(38px, 5vw, 68px)", lineHeight: 1.02, fontWeight: 800, letterSpacing: -1.5 }}>Counselling guides, state by state.</h1>
        <p className="rise d2" style={{ margin: "16px 0 0", fontSize: 18, lineHeight: 1.6, color: "#40524F", maxWidth: 620 }}>Quotas, eligibility, documents and fees for NEET UG and PG counselling in your state.</p>

        {states.length > 1 ? (
          <nav aria-label="Filter by state" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "28px 0 8px" }}>
            <Link href="/blog/" style={chip(!state)}>All states</Link>
            {states.map((s) => (
              <Link key={s} href={`/blog/?state=${encodeURIComponent(s)}`} style={chip(state === s)}>{s}</Link>
            ))}
          </nav>
        ) : null}

        {posts.length === 0 ? (
          <div style={{ marginTop: 32, padding: "40px 24px", textAlign: "center", background: "#FFFFFF", border: "1.5px dashed #D5E3DE", borderRadius: 22, color: "#40524F" }}>
            <p style={{ margin: 0, fontFamily: display, fontSize: 22, fontWeight: 800, color: "#0B2E2C" }}>{state ? `No ${state} guide yet.` : "New guides are on the way."}</p>
            <p style={{ margin: "8px 0 0" }}>
              {state ? <><Link href="/blog/" style={{ color: "#0D9488", fontWeight: 700 }}>See all guides</Link> or </> : "Meanwhile, "}
              <Link href="/contact/" style={{ color: "#0D9488", fontWeight: 700 }}>ask a counsellor</Link>.
            </p>
          </div>
        ) : (
          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 18 }}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="lift" style={{ textDecoration: "none", color: "#0B2E2C", background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 22, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {p.coverImageUrl ? <img src={p.coverImageUrl} alt="" loading="lazy" decoding="async" width={1280} height={720} style={{ width: "100%", height: "auto", aspectRatio: "16 / 9", objectFit: "cover" }} /> : null}
                <span style={{ padding: 22, display: "flex", flexDirection: "column", gap: 8 }}>
                  {p.state ? <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, color: "#0D9488", background: "#E6F4EF", padding: "4px 10px", borderRadius: 999 }}>{p.state}</span> : null}
                  <span style={{ fontFamily: display, fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>{p.title}</span>
                  {p.excerpt ? <span style={{ fontSize: 15, lineHeight: 1.6, color: "#40524F" }}>{p.excerpt}</span> : null}
                  <span style={{ fontSize: 13, color: "#6B7F7B" }}>{longDate(p.publishedAt)}</span>
                </span>
              </Link>
            ))}
          </div>
        )}
        <Pager path="/blog/" params={{ state }} page={page} hasNext={hasNext} />
      </section>
    </PageShell>
  );
}

function chip(on: boolean) {
  return { fontSize: 14, fontWeight: on ? 700 : 600, padding: "8px 16px", borderRadius: 999, textDecoration: "none", border: on ? "none" : "1.5px solid #E3EEEA", background: on ? "#0B2E2C" : "#FFFFFF", color: on ? "#FFFFFF" : "#40524F" } as const;
}
