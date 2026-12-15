"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { display, sampleTestimonials, testimonials as realTestimonials } from "@/lib/data";

const isSample = realTestimonials.length === 0 && process.env.NODE_ENV === "development";
const testimonials = isSample ? sampleTestimonials : realTestimonials;
import { ChatIcon } from "./Icons";
import { HomePackages } from "./HomePackages";
import { DocumentChecklist } from "./DocumentChecklist";

const pains = ["Choice filling mistakes", "Missed round deadlines", "Cut-off confusion", "Document chaos", "Fee & bond surprises"];
const msgs = [
  { left: true, t: "My son has a NEET UG rank. Can he get a government MBBS seat?" },
  { left: false, t: "Let’s check together: category, home state and last year’s round-wise cut-offs." },
  { left: true, t: "And if not, what about private or deemed colleges?" },
  { left: false, t: "We’ll build one list across every quota, so no round is wasted." },
];
const tick = ["MBBS", "BDS", "MD / MS", "MDS", "BAMS", "BHMS", "BUMS", "BVSc"];
const tickB = ["All India Quota", "State Quota", "Deemed", "NRI Quota", "Management Quota", "Mop-up Round", "Stray Vacancy"];
const homeServices = [
  { n: "02", t: "College prediction", d: "Likely colleges from your rank, category and preferences." },
  { n: "03", t: "NRI quota", d: "Eligibility, documents and colleges with NRI seats." },
  { n: "04", t: "Management quota", d: "Private college shortlists by budget, start to allotment." },
  { n: "05", t: "Study in abroad", d: "For those students who are looking for MBBS in low budget." },
  { n: "06", t: "Document prep", d: "Checklists and reporting-day support for every round." },
];
const journey = [
  { n: 1, t: "Share your rank", s: "NEET rank, category and home state." },
  { n: 2, t: "Get your college list", s: "Likely colleges across every quota." },
  { n: 3, t: "Fill choices smartly", s: "A plan for each round, upgrades too." },
  { n: 4, t: "Report and join", s: "Documents ready, seat secured." },
];


export function HomePage() {
  const [tickN, setTickN] = useState(0);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setTickN((n) => n + 1), 1800);
    const start = Date.now();
    const cv = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / 1800);
      setProg(p);
      if (p >= 1) clearInterval(cv);
    }, 40);
    return () => {
      clearInterval(iv);
      clearInterval(cv);
    };
  }, []);

  const e = 1 - Math.pow(1 - prog, 3);
  const step = tickN % (msgs.length + 3);
  const shown = Math.min(step, msgs.length);
  const stats = [
    { v: `${Math.round(15 * e)}%`, l: "seats via All India Quota" },
    { v: `${Math.round(85 * e)}%`, l: "seats via State Quota" },
    { v: String(Math.round(9 * e)), l: "UG & PG courses we guide" },
    { v: `${Math.round(500 * e)}+`, l: "students placed" },
  ];

  return (
    <>
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 520, height: 520, right: -120, top: -80, background: "#CDEFE4", opacity: 0.9 }} aria-hidden="true" />
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 360, height: 360, left: -140, bottom: -60, background: "#FFE3D6", animationDelay: "-6s" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(40px, 6vw, 88px) 20px clamp(56px, 7vw, 104px)", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 64px)", alignItems: "center" }}>
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <div className="rise" style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#FFFFFF", border: "1px solid #D5E6E0", borderRadius: 999, padding: "8px 16px 8px 10px", fontSize: 13, fontWeight: 600 }}>
              <span style={{ position: "relative", width: 10, height: 10 }}>
                <span className="ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#14B8A6" }} />
                <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#0D9488" }} />
              </span>
              NEET UG &amp; PG counselling · Delhi
            </div>
            <h1 className="rise d1" style={{ margin: "22px 0 0", fontFamily: display, fontSize: "clamp(38px, 5vw, 72px)", lineHeight: 1.04, fontWeight: 800, letterSpacing: -1.5 }}>
              Secure your seat
              <br />
              in{" "}
              <span style={{ display: "inline-block", verticalAlign: "bottom", height: "1.08em", overflow: "hidden", color: "#FF6B4A" }}>
                <span className="words" style={{ display: "block" }}>
                  <span style={{ display: "block", height: "1.08em" }}>MBBS.</span>
                  <span style={{ display: "block", height: "1.08em" }}>BDS.</span>
                  <span style={{ display: "block", height: "1.08em" }}>MD / MS.</span>
                  <span style={{ display: "block", height: "1.08em" }}>MDS.</span>
                  <span style={{ display: "block", height: "1.08em" }}>BAMS.</span>
                </span>
              </span>
            </h1>
            <svg width="220" height="18" viewBox="0 0 220 18" fill="none" aria-hidden="true" style={{ display: "block", marginTop: 4 }}>
              <path className="draw" d="M3 13C50 4 110 2 217 9" stroke="#FFC94D" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <p className="rise d2" style={{ margin: "18px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#40524F", maxWidth: 540 }}>
              Your NEET rank, our round-by-round plan. We guide students and parents from result day to reporting day — state quota, all-India quota, NRI and management seats.
            </p>
            <div className="rise d3" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <Link href="/contact" className="btn shine" style={{ background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
                Book a free call <span className="arrow" style={{ display: "inline-block" }}>→</span>
              </Link>
              <Link href="/services" className="btn" style={{ background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 600, padding: "17px 28px", borderRadius: 999 }}>
                See how we help
              </Link>
            </div>
            <div className="rise d4" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28, fontSize: 13, fontWeight: 600, color: "#40524F" }}>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ 5–6 years experience</span>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ Free first call</span>
              <span style={{ background: "#E6F4EF", padding: "8px 14px", borderRadius: 999 }}>✓ Every quota covered</span>
            </div>
          </div>

          <div className="pop d2" style={{ flex: "1 1 380px", minWidth: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "min(100%, 480px)", aspectRatio: "1 / 1" }}>
              <div className="spin" style={{ position: "absolute", inset: "13%", border: "2px dashed #9FD8C8", borderRadius: "50%" }}>
                <Orbit label="MBBS" place="top" />
                <Orbit label="BDS" place="bottom" />
                <Orbit label="MD / MS" place="left" gold />
                <Orbit label="MDS" place="right" />
              </div>
              <div className="spinr-fast" style={{ position: "absolute", inset: "27%", border: "2px solid #CDEFE4", borderRadius: "50%" }}>
                <span className="spin-fast" style={{ position: "absolute", top: -16, left: "50%", marginLeft: -50, width: 100, textAlign: "center", background: "#0D9488", color: "#FFFFFF", borderRadius: 999, padding: "7px 0", fontWeight: 700, fontSize: 13 }}>AIQ 15%</span>
                <span className="spin-fast" style={{ position: "absolute", right: -72, top: "50%", marginTop: -15, width: 124, textAlign: "center", background: "#0B2E2C", color: "#FFFFFF", borderRadius: 999, padding: "7px 0", fontWeight: 700, fontSize: 12 }}>Deemed 100%</span>
                <span className="spin-fast" style={{ position: "absolute", bottom: -16, left: "50%", marginLeft: -50, width: 100, textAlign: "center", background: "#FF6B4A", color: "#1F0C06", borderRadius: 999, padding: "7px 0", fontWeight: 700, fontSize: 13 }}>State 85%</span>
              </div>
              <div style={{ position: "absolute", inset: "36%", borderRadius: "50%", background: "#0B2E2C", color: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: "0 30px 60px -20px rgba(11,46,44,.6)" }}>
                <span style={{ fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: "#9FD8C8" }}>Your rank</span>
                <span style={{ fontFamily: display, fontSize: "clamp(18px, 2.2vw, 28px)", fontWeight: 800, lineHeight: 1.05 }}>Right<br />seat</span>
              </div>
              <div className="float2 stack1" style={{ position: "absolute", left: 0, top: 0, background: "#FFFFFF", borderRadius: 16, padding: "12px 14px", boxShadow: "0 18px 40px -16px rgba(11,46,44,.35)", display: "flex", gap: 10, alignItems: "center", fontSize: 13, fontWeight: 600, maxWidth: 190 }}>
                <span style={{ width: 30, height: 30, flex: "none", borderRadius: 10, background: "#E6F4EF", color: "#0D9488", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>✓</span>
                Choice list ready for Round 1
              </div>
              <div className="float stack2" style={{ position: "absolute", right: 0, bottom: 0, background: "#FFFFFF", borderRadius: 16, padding: "12px 14px", boxShadow: "0 18px 40px -16px rgba(11,46,44,.35)", display: "flex", gap: 10, alignItems: "center", fontSize: 13, fontWeight: 600, maxWidth: 190 }}>
                <span style={{ width: 30, height: 30, flex: "none", borderRadius: 10, background: "#FFE3D6", color: "#C2410C", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>!</span>
                Reporting documents checked
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ transform: "rotate(-1.5deg)", margin: "8px -20px 0", background: "#0D9488", color: "#FFFFFF", overflow: "hidden", whiteSpace: "nowrap", padding: "14px 0" }}>
        <div className="ticker" style={{ display: "inline-flex", gap: 36, fontFamily: display, fontWeight: 700, fontSize: 20 }}>
          {[...tick, ...tick].map((t, i) => (
            <span key={i}>{t} <span style={{ color: "#FFC94D" }}>✺</span></span>
          ))}
        </div>
      </div>
      <div style={{ transform: "rotate(1deg)", margin: "-6px -20px 0", background: "#FFC94D", color: "#0B2E2C", overflow: "hidden", whiteSpace: "nowrap", padding: "12px 0" }}>
        <div className="tickerr" style={{ display: "inline-flex", gap: 36, fontWeight: 700, fontSize: 16 }}>
          {[...tickB, ...tickB].map((t, i) => (
            <span key={i}>{t} ●</span>
          ))}
        </div>
      </div>

      <section className="reveal" style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 120px) 20px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
        <div style={{ flex: "1 1 360px" }}>
          <p style={{ margin: "0 0 10px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>Leave it to us</p>
          <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800 }}>Say goodbye to counselling stress.</h2>
          <svg width="140" height="60" viewBox="0 0 140 60" fill="none" aria-hidden="true" style={{ marginTop: 12 }}>
            <path className="draw" d="M4 10c30 40 70 44 120 30m0 0l-14-12m14 12l-16 8" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 6 }}>
          {pains.map((p, i) =>
            i === tickN % pains.length ? (
              <p key={`${p}-on`} className="pop" style={{ margin: 0, fontFamily: display, fontSize: "clamp(24px, 2.6vw, 36px)", fontWeight: 800, color: "#FF6B4A", textDecoration: "line-through", textDecorationThickness: 3 }}>{p}</p>
            ) : (
              <p key={p} style={{ margin: 0, fontFamily: display, fontSize: "clamp(24px, 2.6vw, 36px)", fontWeight: 700, color: "#C9D6D2", transition: "color .4s" }}>{p}</p>
            )
          )}
        </div>
      </section>

      <section style={{ background: "#0B2E2C", color: "#FFFFFF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(48px, 6vw, 72px) 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 20 }}>
          {stats.map((s) => (
            <div key={s.l} className="reveal-pop" style={{ borderLeft: "3px solid #14B8A6", padding: "6px 0 6px 20px" }}>
              <p style={{ margin: 0, fontFamily: display, fontSize: "clamp(44px, 4.6vw, 64px)", fontWeight: 800, lineHeight: 1, color: "#FFC94D" }}>{s.v}</p>
              <p style={{ margin: "10px 0 0", fontSize: 15, color: "#B9D6CE" }}>{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 120px) 20px" }}>
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-end", justifyContent: "space-between", marginBottom: 36 }}>
          <div>
            <p style={{ margin: "0 0 10px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>What we do</p>
            <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800, maxWidth: 640 }}>Every route to a medical seat, in one place.</h2>
          </div>
          <Link href="/services" className="btn" style={{ color: "#0B2E2C", fontWeight: 700, textDecoration: "none", border: "1.5px solid #0B2E2C", padding: "12px 20px", borderRadius: 999 }}>
            All services <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 18 }}>
          <Link href="/services" className="tilt reveal" style={{ gridRow: "span 2", textDecoration: "none", background: "#0B2E2C", color: "#FFFFFF", borderRadius: 28, padding: 30, display: "flex", flexDirection: "column", gap: 14, minHeight: 420, position: "relative", overflow: "hidden" }}>
            <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 260, height: 260, right: -80, bottom: -80, background: "#0D9488", opacity: 0.5 }} aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#FFC94D", letterSpacing: 1 }}>01 · CORE</span>
            <h3 style={{ margin: 0, fontFamily: display, fontSize: 32, lineHeight: 1.1, fontWeight: 800 }}>NEET UG / PG counselling</h3>
            <p style={{ margin: 0, color: "#B9D6CE", lineHeight: 1.6 }}>Registration, choice filling, allotment and upgrades — handled round by round.</p>
            <div style={{ position: "relative", marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="stack1" style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.16)", borderRadius: 14, padding: "12px 14px", fontSize: 14 }}>● Registration · MCC + state</div>
              <div className="stack2" style={{ background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 14, padding: "12px 14px", fontSize: 14 }}>● Choice filling · every round</div>
              <div className="stack3" style={{ background: "#FF6B4A", color: "#1F0C06", borderRadius: 14, padding: "12px 14px", fontSize: 14, fontWeight: 700 }}>✓ Seat allotted · report on time</div>
            </div>
          </Link>
          {homeServices.map((s) => (
            <Link key={s.n} href="/services" className="lift reveal" style={{ textDecoration: "none", color: "#0B2E2C", background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 24, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#0D9488" }}>{s.n}</span>
                <span className="arrow" style={{ width: 36, height: 36, borderRadius: "50%", background: "#E6F4EF", display: "flex", alignItems: "center", justifyContent: "center" }}>↗</span>
              </div>
              <h3 style={{ margin: 0, fontFamily: display, fontSize: 22, fontWeight: 800 }}>{s.t}</h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#40524F" }}>{s.d}</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "#E6F4EF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <h2 className="reveal" style={{ margin: "0 0 44px", fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800, textAlign: "center" }}>From rank to reporting, in four steps.</h2>
          <div style={{ position: "relative" }}>
            <svg className="desk-only" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", left: "8%", right: "8%", top: 30, width: "84%", height: 40 }}>
              <path className="draw" d="M0 20 C 160 -10, 340 50, 500 20 S 840 -10, 1000 20" stroke="#14B8A6" strokeWidth="3" strokeDasharray="1000" fill="none" />
            </svg>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 24 }}>
              {journey.map((j) => (
                <div key={j.n} className="reveal-pop" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <div className="lift" style={{ width: 76, height: 76, borderRadius: 24, background: "#FFFFFF", border: "2px solid #14B8A6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 28, fontWeight: 800, color: "#0D9488" }}>0{j.n}</div>
                  <h3 style={{ margin: "6px 0 0", fontSize: 19, fontWeight: 700 }}>{j.t}</h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#40524F", maxWidth: 240 }}>{j.s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#0B2E2C", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
        <div className="glow" style={{ position: "absolute", width: 600, height: 600, left: "50%", top: -200, marginLeft: -300, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.35), transparent 65%)" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px", display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
          <div className="reveal" style={{ flex: "1 1 380px" }}>
            <span style={{ display: "inline-block", background: "#FF6B4A", color: "#1F0C06", fontWeight: 700, fontSize: 12, padding: "6px 12px", borderRadius: 999, letterSpacing: 1 }}>REAL PEOPLE, NOT BOTS</span>
            <h2 style={{ margin: "18px 0 14px", fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800 }}>
              Talk it through with a counsellor{" "}
              <span className="wave" style={{ verticalAlign: "middle" }}>
                <ChatIcon color="#FFC94D" size={44} />
              </span>
            </h2>
            <p style={{ margin: "0 0 26px", fontSize: 17, lineHeight: 1.65, color: "#B9D6CE" }}>Ask anything about rank, quota, fees or bonds. You get answers for your case, not a generic list.</p>
            <Link href="/contact" className="btn shine" style={{ display: "inline-block", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "16px 26px", borderRadius: 999 }}>
              Start a conversation <span className="arrow" style={{ display: "inline-block" }}>→</span>
            </Link>
          </div>
          <div style={{ flex: "1 1 400px", minWidth: 0, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 28, padding: 22, display: "flex", flexDirection: "column", gap: 12, minHeight: 420 }}>
            <p style={{ margin: "0 0 6px", fontSize: 12, color: "#86A9A0", textAlign: "center" }}>Example conversation</p>
            {msgs.slice(0, shown).map((c, i) => (
              <div key={i} className="pop" style={{ alignSelf: c.left ? "flex-start" : "flex-end", maxWidth: "82%", background: c.left ? "#FFFFFF" : "#14B8A6", color: c.left ? "#0B2E2C" : "#04201C", borderRadius: c.left ? "18px 18px 18px 4px" : "18px 18px 4px 18px", padding: "12px 16px", fontSize: 15, lineHeight: 1.5, fontWeight: c.left ? 400 : 500 }}>{c.t}</div>
            ))}
            {step < msgs.length && (
              <div className="dots" style={{ alignSelf: "flex-start", background: "rgba(255,255,255,.12)", borderRadius: 18, padding: "12px 18px", fontSize: 22, lineHeight: "10px", letterSpacing: 2 }}>
                <span>•</span><span>•</span><span>•</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <HomePackages />

      <DocumentChecklist />

      {testimonials.length > 0 ? (
        <section style={{ background: "#FFFFFF", padding: "clamp(64px, 7vw, 96px) 0", overflow: "hidden" }}>
          <h2 className="reveal" style={{ margin: "0 20px 36px", fontFamily: display, fontSize: "clamp(30px, 3.4vw, 48px)", fontWeight: 800, textAlign: "center" }}>Students we&apos;ve guided</h2>
          <div style={{ overflow: "hidden" }}>
            <div className="ticker" style={{ display: "inline-flex", gap: 20, padding: "10px 0" }}>
              {[...testimonials, ...testimonials].map((t, i) => (
                <div key={i} className="lift" aria-hidden={i >= testimonials.length} style={{ width: 320, flex: "none", background: "#FBF8F3", border: "1px solid #E3EEEA", borderRadius: 22, padding: 24, whiteSpace: "normal" }}>
                  <p style={{ margin: 0, fontFamily: display, color: "#FF6B4A", fontSize: 48, lineHeight: 0.6 }}>&ldquo;{isSample ? <span style={{ float: "right", fontFamily: "inherit", fontSize: 11, lineHeight: 1, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#1F0C06", background: "#FFC94D", borderRadius: 999, padding: "5px 9px" }}>Sample</span> : null}</p>
                  <p style={{ margin: "10px 0 18px", fontSize: 15, lineHeight: 1.6, color: "#40524F" }}>{t.quote}</p>
                  <p style={{ margin: 0, fontWeight: 700 }}>{t.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 13, color: "#6B7F7B" }}>{t.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 6vw, 96px) 20px" }}>
        <div className="reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#FF6B4A", borderRadius: 36, padding: "clamp(32px, 5vw, 72px)", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between" }}>
          <div className="spin" style={{ position: "absolute", width: 420, height: 420, right: -120, top: -160, border: "2px dashed rgba(31,12,6,.25)", borderRadius: "50%" }} aria-hidden="true" />
          <div className="spinr" style={{ position: "absolute", width: 260, height: 260, right: -40, top: -80, border: "2px dashed rgba(31,12,6,.25)", borderRadius: "50%" }} aria-hidden="true" />
          <div style={{ position: "relative", flex: "1 1 400px", color: "#1F0C06" }}>
            <h2 style={{ margin: "0 0 12px", fontFamily: display, fontSize: "clamp(32px, 4vw, 54px)", lineHeight: 1.05, fontWeight: 800 }}>Your seat won&apos;t wait. Neither should you.</h2>
            <p style={{ margin: 0, fontSize: 17 }}>Free first call. A clear plan for every counselling round.</p>
          </div>
          <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link href="/contact" className="btn" style={{ background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>Book free call</Link>
            <a href="tel:+919211203953" className="btn" style={{ background: "#FFFFFF", color: "#0B2E2C", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>+91 92112 03953</a>
          </div>
        </div>
      </section>
    </>
  );
}

function Orbit({ label, place, gold }: { label: string; place: "top" | "bottom" | "left" | "right"; gold?: boolean }) {
  const pos =
    place === "top" ? { top: -18, left: "50%", marginLeft: -44 } :
    place === "bottom" ? { bottom: -18, left: "50%", marginLeft: -44 } :
    place === "left" ? { left: -44, top: "50%", marginTop: -18 } :
    { right: -44, top: "50%", marginTop: -18 };
  return (
    <span className="spinr" style={{ position: "absolute", width: 88, textAlign: "center", background: gold ? "#FFC94D" : "#FFFFFF", border: gold ? "none" : "1px solid #D5E6E0", borderRadius: 999, padding: "8px 0", fontWeight: 700, fontSize: 14, boxShadow: gold ? undefined : "0 8px 20px -10px rgba(11,46,44,.3)", ...pos }}>
      {label}
    </span>
  );
}
