import { PageShell } from "@/components/PageShell";

// Shown while the blog list loads, in the same shape as the cards, so nothing jumps when they arrive.
export default function Loading() {
  const block = (w: string | number, h: number, extra: object = {}) => (
    <span style={{ display: "block", width: w, height: h, borderRadius: 12, background: "#EAF1EE", ...extra }} className="skel-pulse" />
  );
  return (
    <PageShell>
      <section aria-busy="true" aria-label="Loading guides" style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(40px, 6vw, 80px) 20px" }}>
        {block(80, 14, { marginBottom: 16 })}
        {block("min(100%, 640px)", 56, { marginBottom: 16 })}
        {block("min(100%, 520px)", 20)}
        <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 18 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 22, padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
              {block(90, 22, { borderRadius: 999 })}
              {block("90%", 24)}
              {block("100%", 16)}
              {block("70%", 16)}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
