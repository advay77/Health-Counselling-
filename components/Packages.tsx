import Link from "next/link";
import { display, packages } from "@/lib/data";

export function Packages() {
  return (
    <section id="packages" style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 120px) 20px" }}>
      <div className="reveal" style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 16 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0B2E2C", color: "#FFFFFF", fontWeight: 700, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>
            <span className="glow" style={{ width: 8, height: 8, borderRadius: "50%", background: "#14B8A6" }} />
            NEET UG 2027
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0B2E2C", color: "#FFFFFF", fontWeight: 700, fontSize: 13, padding: "8px 14px", borderRadius: 999 }}>
            <span className="glow" style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFC94D" }} />
            NEET PG 2027
          </span>
        </div>
        <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800 }}>
          Counselling <span style={{ color: "#FF6B4A" }}>packages</span>
        </h2>
        <p style={{ margin: "14px auto 0", fontSize: 17, lineHeight: 1.6, color: "#40524F", maxWidth: 560 }}>
          Four packages, one price list. The same pricing applies to both NEET UG and NEET PG counselling.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 262px), 1fr))", gap: 18, alignItems: "stretch" }}>
        {packages.map((k) =>
          k.dark ? (
            <div key={k.n} className="lift reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#0B2E2C", border: "1.5px solid #0B2E2C", borderRadius: 28, padding: "26px 24px", display: "flex", flexDirection: "column", gap: 14, color: "#FFFFFF" }}>
              <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 190, height: 190, right: -70, top: -70, background: "#0D9488", opacity: 0.55 }} aria-hidden="true" />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: display, fontSize: 15, fontWeight: 800, color: "#FFC94D" }}>{k.n}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#0B2E2C", background: "#FFC94D", padding: "5px 10px", borderRadius: 999 }}>UG &amp; PG 2027</span>
              </div>
              <h3 style={{ position: "relative", margin: 0, fontFamily: display, fontSize: 22, lineHeight: 1.2, fontWeight: 800, minHeight: "3.6em" }}>{k.name}</h3>
              <p style={{ position: "relative", margin: 0, fontFamily: display, fontSize: 44, fontWeight: 800, lineHeight: 1, color: "#FFFFFF" }}>{k.price}</p>
              <div style={{ height: 1, background: "rgba(255,255,255,.16)" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {k.pts.map((p) => (
                  <div key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 15, lineHeight: 1.5, color: "#D7F0E8" }}>
                    <span style={{ width: 20, height: 20, flex: "none", marginTop: 1, borderRadius: "50%", background: "#14B8A6", color: "#04201C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn shine" style={{ marginTop: "auto", textAlign: "center", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: 14, borderRadius: 999 }}>
                Choose package <span className="arrow" style={{ display: "inline-block" }}>→</span>
              </Link>
            </div>
          ) : (
            <div key={k.n} className="lift reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 28, padding: "26px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 170, height: 170, right: -70, top: -70, background: k.tint }} aria-hidden="true" />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: display, fontSize: 15, fontWeight: 800, color: "#0D9488" }}>{k.n}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#40524F", background: "#F1F6F4", padding: "5px 10px", borderRadius: 999 }}>UG &amp; PG 2027</span>
              </div>
              <h3 style={{ position: "relative", margin: 0, fontFamily: display, fontSize: 22, lineHeight: 1.2, fontWeight: 800, color: "#0B2E2C", minHeight: "3.6em" }}>{k.name}</h3>
              <p style={{ position: "relative", margin: 0, fontFamily: display, fontSize: 44, fontWeight: 800, lineHeight: 1, color: "#0B2E2C" }}>{k.price}</p>
              <div style={{ height: 1, background: "#E3EEEA" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {k.pts.map((p) => (
                  <div key={p} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 15, lineHeight: 1.5, color: "#2C3E3B" }}>
                    <span style={{ width: 20, height: 20, flex: "none", marginTop: 1, borderRadius: "50%", background: "#E6F4EF", color: "#0D9488", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800 }}>✓</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn" style={{ marginTop: "auto", textAlign: "center", background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: 14, borderRadius: 999 }}>
                Choose package <span className="arrow" style={{ display: "inline-block" }}>→</span>
              </Link>
            </div>
          )
        )}
      </div>
      <p className="reveal" style={{ margin: "22px 0 0", textAlign: "center", fontSize: 14, color: "#6B7F7B" }}>
        Not sure which package fits? <Link href="/contact" style={{ color: "#0B2E2C", fontWeight: 700 }}>Talk to a counsellor first</Link> — the first call is free.
      </p>
    </section>
  );
}
