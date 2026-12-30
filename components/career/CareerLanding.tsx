import Link from "next/link";
import { Suspense } from "react";
import { display } from "@/lib/data";
import type { PublicPackage } from "@/lib/packages";
import { CareerFaq } from "./CareerFaq";
import { CareerForm } from "./CareerForm";
import { audiences, reasons, services, steps } from "./content";

const rupees = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;
const eyebrow = (color: string) => ({ margin: "0 0 12px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" as const, color, fontWeight: 700 });
const h2 = { margin: 0, fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: -0.8 };
const wrap = { maxWidth: 1240, margin: "0 auto", padding: "clamp(64px, 8vw, 112px) 20px" };
const tints = [
  { bg: "#FFFFFF", ink: "#0B2E2C", tag: "#E6F4EF", tagInk: "#0D9488", label: "Start here" },
  { bg: "#0B2E2C", ink: "#FFFFFF", tag: "#FFC94D", tagInk: "#0B2E2C", label: "Most chosen" },
  { bg: "#FFFFFF", ink: "#0B2E2C", tag: "#FFE3D6", tagInk: "#C2410C", label: "Complete plan" },
];

export function CareerLanding({ packages }: { packages: PublicPackage[] }) {
  const formPackages = packages.map((p) => ({ slug: p.slug, name: p.name, price: rupees(p.pricePaise) }));

  return (
    <>
      {/* 1. Hero */}
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 520, height: 520, right: -140, top: -120, background: "#FFE3D6" }} aria-hidden="true" />
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 340, height: 340, left: -140, bottom: -80, background: "#CDEFE4", animationDelay: "-6s" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(40px, 6vw, 88px) 20px clamp(56px, 7vw, 104px)", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 64px)", alignItems: "center" }}>
          <div style={{ flex: "1 1 500px", minWidth: 0 }}>
            <div className="rise" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#FFFFFF", border: "1px solid #F5D3C4", borderRadius: 999, padding: "8px 16px 8px 10px", fontSize: 13, fontWeight: 600 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6B4A" }} />
              Career Counselling · Class 9 to college · Online
            </div>
            <h1 className="rise d1" style={{ margin: "22px 0 0", fontFamily: display, fontSize: "clamp(38px, 5vw, 72px)", lineHeight: 1.04, fontWeight: 800, letterSpacing: -1.5 }}>
              Your future deserves a <span style={{ color: "#FF6B4A" }}>clear direction.</span>
            </h1>
            <svg width="240" height="18" viewBox="0 0 240 18" fill="none" aria-hidden="true" style={{ display: "block", marginTop: 6 }}>
              <path className="draw" d="M3 13C60 4 130 2 237 9" stroke="#FFC94D" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <p className="rise d2" style={{ margin: "18px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#40524F", maxWidth: 540 }}>
              Discover your strengths, explore career possibilities and build a personalized roadmap with AATRYE.
            </p>
            <div className="rise d3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <Link href="#enquire" className="btn shine" style={{ background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
                Book a Career Counselling Session <span className="arrow" style={{ display: "inline-block" }}>→</span>
              </Link>
              <Link href="#services" className="btn" style={{ background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "17px 28px", borderRadius: 999 }}>
                Explore Our Services
              </Link>
            </div>
            <div className="rise d4" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28, fontSize: 13, fontWeight: 600, color: "#40524F" }}>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ Online sessions</span>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ Parents welcome</span>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ Personal roadmap</span>
            </div>
          </div>

          <div className="pop d2" style={{ flex: "1 1 380px", minWidth: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "min(100%, 480px)" }}>
              <div style={{ background: "#0B2E2C", color: "#FFFFFF", borderRadius: 32, padding: "28px 26px 30px", boxShadow: "0 40px 80px -30px rgba(11,46,44,.55)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <span style={{ fontFamily: display, fontSize: 20, fontWeight: 800 }}>Your career roadmap</span>
                  <span style={{ fontSize: 12, fontWeight: 700, background: "#FFC94D", color: "#0B2E2C", padding: "5px 10px", borderRadius: 999 }}>Personalized</span>
                </div>
                <svg viewBox="0 0 420 270" style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="A roadmap from class 10 to a career">
                  <path d="M34 214 C 110 214, 110 150, 170 150 S 250 96, 286 96 S 350 40, 388 34" stroke="rgba(255,255,255,.12)" strokeWidth="14" fill="none" strokeLinecap="round" />
                  <path className="draw" d="M34 214 C 110 214, 110 150, 170 150 S 250 96, 286 96 S 350 40, 388 34" stroke="#14B8A6" strokeWidth="5" fill="none" strokeLinecap="round" />
                  {([
                    { x: 34, y: 214, t: "Class 10", s: "Choose a stream", c: "#CDEFE4", a: "start" },
                    { x: 170, y: 150, t: "Class 12", s: "Courses & exams", c: "#FFE3D6", a: "middle" },
                    { x: 286, y: 96, t: "College", s: "Shortlist", c: "#FFEFC2", a: "middle" },
                    { x: 388, y: 34, t: "Career", s: "Your goal", c: "#FF6B4A", a: "end" },
                  ] as const).map((m, i) => (
                    <g key={m.t}>
                      <circle cx={m.x} cy={m.y} r={i === 3 ? 15 : 11} fill={m.c} stroke="#0B2E2C" strokeWidth="4" />
                      <text x={m.x + (i === 0 ? -6 : 0)} y={m.y + (i === 3 ? 40 : 34)} textAnchor={m.a} fontSize="15" fontWeight="800" fill="#FFFFFF" fontFamily="Plus Jakarta Sans">{m.t}</text>
                      <text x={m.x + (i === 0 ? -6 : 0)} y={m.y + (i === 3 ? 56 : 50)} textAnchor={m.a} fontSize="12" fontWeight="600" fill="#9FD8C8" fontFamily="Plus Jakarta Sans">{m.s}</text>
                    </g>
                  ))}
                </svg>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 14 }}>
                  {[["Interests", "#5EEAD4"], ["Strengths", "#FFC94D"], ["Goals", "#FF8A6E"]].map(([t, c]) => (
                    <span key={t} style={{ background: "rgba(255,255,255,.07)", borderRadius: 14, padding: "10px 12px", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />{t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="float2" style={{ position: "absolute", left: -18, top: "42%", background: "#FFFFFF", borderRadius: 16, padding: "12px 14px", boxShadow: "0 18px 40px -16px rgba(11,46,44,.35)", display: "flex", gap: 10, alignItems: "center", fontSize: 13, fontWeight: 600, maxWidth: 210 }}>
                <span style={{ width: 30, height: 30, flex: "none", borderRadius: 10, background: "#E6F4EF", color: "#0D9488", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>✓</span>
                Strengths and interests mapped
              </div>
              <div className="float" style={{ position: "absolute", right: -10, bottom: -24, background: "#FFFFFF", borderRadius: 16, padding: "12px 14px", boxShadow: "0 18px 40px -16px rgba(11,46,44,.35)", display: "flex", gap: 10, alignItems: "center", fontSize: 13, fontWeight: 600, maxWidth: 200 }}>
                <span style={{ width: 30, height: 30, flex: "none", borderRadius: 10, background: "#FFE3D6", color: "#C2410C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>★</span>
                Next steps you can act on
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who we help */}
      <section style={wrap}>
        <p className="reveal" style={eyebrow("#0D9488")}>Who we help</p>
        <h2 className="reveal" style={{ ...h2, marginBottom: 28 }}>Guidance for every stage.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
          {audiences.map((a) => (
            <div key={a.id} className="lift reveal-pop" style={{ background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 26, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", background: a.bg, color: a.accent, fontWeight: 800, fontSize: 13, padding: "6px 12px", borderRadius: 999 }}>{a.t.replace(" Students", "")}</span>
              <h3 style={{ margin: 0, fontFamily: display, fontSize: 23, fontWeight: 800 }}>{a.t}</h3>
              <p style={{ margin: 0, color: "#40524F", lineHeight: 1.55 }}>{a.d}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                {a.pts.map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10, fontSize: 14, color: "#0B2E2C" }}><span style={{ color: a.accent, fontWeight: 800 }}>✓</span>{p}</li>
                ))}
              </ul>
              <Link href={`?level=${encodeURIComponent(a.level)}#enquire`} scroll={false} className="btn" style={{ marginTop: 6, textAlign: "center", background: a.bg, color: "#0B2E2C", textDecoration: "none", fontWeight: 700, padding: "13px 18px", borderRadius: 999 }}>
                Get guidance <span className="arrow" style={{ display: "inline-block" }}>→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" style={{ background: "#0B2E2C", color: "#FFFFFF", position: "relative", overflow: "hidden", scrollMarginTop: 80 }}>
        <div className="glow" style={{ position: "absolute", width: 640, height: 640, left: -240, top: -260, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.3), transparent 65%)" }} aria-hidden="true" />
        <div style={{ ...wrap, position: "relative" }}>
          <p className="reveal" style={eyebrow("#FFC94D")}>Our services</p>
          <h2 className="reveal" style={{ ...h2, marginBottom: 28 }}>Everything a big decision needs.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: 14 }}>
            {services.map((s, i) => (
              <div key={s.t} className="reveal" style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 22, padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontFamily: display, fontSize: 15, fontWeight: 800, color: "#5EEAD4" }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 style={{ margin: 0, fontFamily: display, fontSize: 20, fontWeight: 800 }}>{s.t}</h3>
                <p style={{ margin: 0, color: "#B9D6CE", lineHeight: 1.55, fontSize: 15 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section style={wrap}>
        <p className="reveal" style={eyebrow("#0D9488")}>How it works</p>
        <h2 className="reveal" style={{ ...h2, marginBottom: 32 }}>Five simple steps.</h2>
        <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 14, counterReset: "s" }}>
          {steps.map((s, i) => (
            <li key={s.t} className="reveal-pop" style={{ position: "relative", background: i === 2 ? "#FF6B4A" : "#FFFFFF", border: i === 2 ? "none" : "1.5px solid #E3EEEA", borderRadius: 24, padding: 22 }}>
              <span style={{ display: "flex", width: 44, height: 44, borderRadius: 14, background: i === 2 ? "#1F0C06" : "#0B2E2C", color: "#FFFFFF", alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 800, fontSize: 19 }}>{i + 1}</span>
              <h3 style={{ margin: "16px 0 6px", fontFamily: display, fontSize: 19, fontWeight: 800, color: i === 2 ? "#1F0C06" : "#0B2E2C" }}>{s.t}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: i === 2 ? "#3A1609" : "#40524F" }}>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Why AATRYE */}
      <section style={{ background: "#E6F4EF" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 300px" }}>
              <p className="reveal" style={eyebrow("#0D9488")}>Why AATRYE</p>
              <h2 className="reveal" style={h2}>Advice you can trust, and act on.</h2>
            </div>
            <div style={{ flex: "2 1 560px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 14 }}>
              {reasons.map((r) => (
                <div key={r.t} className="lift reveal-pop" style={{ background: "#FFFFFF", borderRadius: 20, padding: 20, display: "flex", gap: 14 }}>
                  <span style={{ width: 34, height: 34, flex: "none", borderRadius: 12, background: "#0D9488", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>✓</span>
                  <span>
                    <span style={{ display: "block", fontWeight: 800, color: "#0B2E2C" }}>{r.t}</span>
                    <span style={{ display: "block", marginTop: 4, fontSize: 14, color: "#40524F", lineHeight: 1.5 }}>{r.d}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Packages (from the admin panel) */}
      <section id="packages" style={{ ...wrap, scrollMarginTop: 80 }}>
        <p className="reveal" style={{ ...eyebrow("#C2410C"), textAlign: "center" }}>Counselling packages</p>
        <h2 className="reveal" style={{ ...h2, textAlign: "center" }}>Pick the help you need.</h2>
        <p className="reveal" style={{ margin: "12px auto 32px", maxWidth: 560, textAlign: "center", color: "#40524F" }}>Clear prices, no hidden charges. Not sure which one? Send an enquiry and we&apos;ll suggest one.</p>
        {packages.length === 0 ? (
          <p style={{ textAlign: "center", color: "#40524F" }}>Packages will be announced soon. <Link href="#enquire" style={{ color: "#0D9488", fontWeight: 700 }}>Send an enquiry</Link> to hear first.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 18, alignItems: "stretch" }}>
            {packages.map((p, i) => {
              const t = tints[i % tints.length];
              const dark = t.bg === "#0B2E2C";
              const muted = dark ? "#9FD8C8" : "#6B7F7B";
              const facts = [
                ...p.inclusions,
                ...(p.sessionMinutes ? [`${p.sessionMinutes}-minute online session`] : []),
                ...p.deliverables.map((d) => `You get: ${d}`),
                ...(p.followUp ? [`Follow-up: ${p.followUp}`] : []),
              ];
              return (
                <div key={p.slug} className="lift reveal-pop" style={{ background: t.bg, color: t.ink, border: dark ? "none" : "1.5px solid #E3EEEA", borderRadius: 30, padding: "clamp(24px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: 16, boxShadow: dark ? "0 30px 60px -30px rgba(11,46,44,.6)" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <span style={{ fontFamily: display, fontWeight: 800, color: dark ? "#5EEAD4" : "#0D9488" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontSize: 12, fontWeight: 800, background: t.tag, color: t.tagInk, padding: "6px 12px", borderRadius: 999 }}>{t.label}</span>
                  </div>
                  <h3 style={{ margin: 0, fontFamily: display, fontSize: 26, fontWeight: 800, lineHeight: 1.1 }}>{p.name}</h3>
                  <p style={{ margin: 0, fontFamily: display, fontSize: 46, fontWeight: 800, letterSpacing: -1 }}>{rupees(p.pricePaise)}</p>
                  <div style={{ height: 1, background: dark ? "rgba(255,255,255,.14)" : "#E3EEEA" }} />
                  {facts.length ? (
                    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                      {facts.map((x) => (
                        <li key={x} style={{ display: "flex", gap: 10, fontSize: 15, lineHeight: 1.5 }}><span style={{ color: dark ? "#FFC94D" : "#0D9488", fontWeight: 800 }}>✓</span>{x}</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ margin: 0, flex: 1, fontSize: 15, color: muted }}>Full inclusions, session length and follow-up are shared on your first call.</p>
                  )}
                  <Link href={`?package=${p.slug}#enquire`} scroll={false} className="btn shine" style={{ textAlign: "center", background: dark ? "#FF6B4A" : "#0B2E2C", color: dark ? "#1F0C06" : "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: "15px 22px", borderRadius: 999 }}>
                    Book this session <span className="arrow" style={{ display: "inline-block" }}>→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
        <p style={{ margin: "18px 0 0", textAlign: "center", fontSize: 13, color: "#6B7F7B" }}>
          Online sessions. Please read our <Link href="/payment-terms/" style={{ color: "#0D9488" }}>payment terms</Link> before booking.
        </p>
      </section>

      {/* 7. Enquiry form + FAQs */}
      <section id="enquire" style={{ background: "#FFF4EE", scrollMarginTop: 80 }}>
        <div style={{ ...wrap, display: "flex", flexWrap: "wrap", gap: "clamp(28px, 4vw, 56px)", alignItems: "flex-start" }}>
          <div style={{ flex: "3 1 520px", minWidth: 0 }}>
            <p className="reveal" style={eyebrow("#C2410C")}>Register</p>
            <h2 className="reveal" style={{ ...h2, marginBottom: 22 }}>Tell us about the student.</h2>
            <Suspense fallback={<div style={{ height: 520, background: "#0B2E2C", borderRadius: 32 }} />}>
              <CareerForm packages={formPackages} />
            </Suspense>
          </div>
          <div style={{ flex: "2 1 360px", minWidth: 0 }}>
            <p className="reveal" style={eyebrow("#0D9488")}>FAQs</p>
            <h2 className="reveal" style={{ ...h2, marginBottom: 22 }}>Questions families ask.</h2>
            <CareerFaq />
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 6vw, 96px) 20px" }}>
        <div className="reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#0B2E2C", borderRadius: 36, padding: "clamp(32px, 5vw, 64px)", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div className="spin" style={{ position: "absolute", width: 380, height: 380, right: -120, top: -150, border: "2px dashed rgba(255,201,77,.35)", borderRadius: "50%" }} aria-hidden="true" />
          <h2 style={{ position: "relative", margin: 0, flex: "1 1 420px", fontFamily: display, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.05, fontWeight: 800, color: "#FFFFFF" }}>
            Take the first step towards a <span style={{ color: "#FFC94D" }}>clearer future.</span>
          </h2>
          <Link href="#enquire" className="btn shine" style={{ position: "relative", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
            Book Your Career Counselling Session <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
