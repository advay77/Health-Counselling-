"use client";

import Link from "next/link";
import { useState } from "react";
import { courses, display } from "@/lib/data";

const levels = ["All", "Undergraduate", "Postgraduate"];
const keys = ["All", "UG", "PG"];

export function CoursesPage() {
  const [level, setLevel] = useState(0);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const list = courses.map((c, i) => ({ ...c, i })).filter((c) => level === 0 || c.lvl === keys[level]);

  return (
    <>
      <section style={{ position: "relative", overflow: "hidden", background: "#0B2E2C", color: "#FFFFFF", margin: "16px clamp(12px, 2vw, 24px) 0", borderRadius: 36 }}>
        <div className="glow" style={{ position: "absolute", width: 560, height: 560, left: -160, top: -240, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.4), transparent 65%)" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1180, margin: "0 auto", padding: "clamp(48px, 6vw, 88px) clamp(20px, 4vw, 48px)", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <p className="rise" style={{ margin: "0 0 14px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#FFC94D", fontWeight: 700 }}>Courses</p>
            <h1 className="rise d1" style={{ margin: 0, fontFamily: display, fontSize: "clamp(40px, 5vw, 72px)", lineHeight: 1.02, fontWeight: 800, maxWidth: 720, letterSpacing: -1.2 }}>9 courses. One clear path to each.</h1>
            <p className="rise d2" style={{ margin: "18px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#B9D6CE", maxWidth: 560 }}>Tap any card to flip it and see eligibility and careers.</p>
          </div>
          <div aria-hidden="true" style={{ flex: "0 1 300px", display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <span className="float" style={{ background: "#FFC94D", color: "#0B2E2C", fontFamily: display, fontWeight: 800, fontSize: "clamp(17px, 1.8vw, 22px)", padding: "10px 22px", borderRadius: 999, transform: "rotate(-6deg)" }}>MBBS</span>
            <span className="float2" style={{ background: "#FF6B4A", color: "#1F0C06", fontFamily: display, fontWeight: 800, fontSize: "clamp(16px, 1.6vw, 20px)", padding: "10px 18px", borderRadius: 999 }}>MD / MS / DNB</span>
            <span className="float" style={{ background: "#14B8A6", color: "#04201C", fontFamily: display, fontWeight: 800, fontSize: "clamp(17px, 1.8vw, 22px)", padding: "10px 22px", borderRadius: 999, animationDelay: "-2s" }}>BDS</span>
            <span className="float2" style={{ background: "#FFFFFF", color: "#0B2E2C", fontFamily: display, fontWeight: 800, fontSize: "clamp(17px, 1.8vw, 22px)", padding: "10px 22px", borderRadius: 999, animationDelay: "-3s" }}>MDS</span>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(48px, 6vw, 80px) 20px clamp(72px, 8vw, 112px)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
          <div role="group" aria-label="Filter courses" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 999, padding: 6, width: "min(100%, 460px)" }}>
            <div aria-hidden="true" style={{ position: "absolute", top: 6, bottom: 6, left: 6, width: "calc((100% - 12px) / 3)", borderRadius: 999, background: "#0B2E2C", transition: "transform .45s cubic-bezier(.2,.7,.2,1)", transform: `translateX(${level * 100}%)` }} />
            {levels.map((k, i) => (
              <button key={k} type="button" onClick={() => setLevel(i)} style={{ position: "relative", fontWeight: i === level ? 700 : 600, fontSize: 15, padding: "12px 6px", border: "none", background: "none", cursor: "pointer", color: i === level ? "#FFFFFF" : "#40524F", transition: "color .3s" }}>
                {k}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 270px), 1fr))", gap: 20 }}>
          {list.map((c) => (
            <button key={c.i} type="button" onClick={() => setFlipped((f) => ({ ...f, [c.i]: !f[c.i] }))} className="pop" aria-label={`${c.k} — flip card for details`} style={{ textAlign: "left", border: "none", background: "none", padding: 0, cursor: "pointer", height: 330, perspective: 1100 }}>
              <span style={{ display: "block", position: "relative", width: "100%", height: "100%", transformStyle: "preserve-3d", transition: "transform .7s cubic-bezier(.2,.7,.2,1)", transform: flipped[c.i] ? "rotateY(180deg)" : "rotateY(0deg)" }}>
                <span style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: c.bg, borderRadius: 26, padding: 24, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <img src={c.img} alt="" aria-hidden="true" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
                  <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${c.bg}00 0%, ${c.bg}14 30%, ${c.bg}B8 52%, ${c.bg}F2 68%, ${c.bg} 100%)` }} />
                  <span style={{ position: "relative", alignSelf: "flex-start", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: "#0B2E2C", background: "rgba(255,255,255,.88)", padding: "6px 10px", borderRadius: 999 }}>{c.lvl === "UG" ? "UNDERGRADUATE" : "POSTGRADUATE"}</span>
                  <span style={{ position: "relative", fontFamily: display, fontSize: c.k.length > 10 ? 34 : 56, fontWeight: 800, lineHeight: 1.05, marginTop: "auto", color: "#0B2E2C" }}>{c.k}</span>
                  <span style={{ position: "relative", marginTop: 10, fontSize: 15, fontWeight: 600, color: "#0B2E2C", lineHeight: 1.4 }}>{c.name}</span>
                  <span style={{ position: "relative", marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ background: "rgba(11,46,44,.1)", padding: "6px 12px", borderRadius: 999, fontSize: 13, fontWeight: 700, color: "#0B2E2C" }}>{c.dur}</span>
                    <span style={{ width: 38, height: 38, borderRadius: "50%", background: "#0B2E2C", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>↻</span>
                  </span>
                </span>
                <span style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "#0B2E2C", color: "#FFFFFF", borderRadius: 26, padding: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ fontFamily: display, fontSize: 26, fontWeight: 800 }}>{c.k}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.55, color: "#B9D6CE" }}>{c.about}</span>
                  <span style={{ fontSize: 13, color: "#FFC94D", fontWeight: 700 }}>Eligibility · {c.elig}</span>
                  <span style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                    {c.jobs.map((j) => (
                      <span key={j} style={{ background: "rgba(255,255,255,.1)", padding: "6px 10px", borderRadius: 999, fontSize: 12 }}>{j}</span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section style={{ background: "#E6F4EF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div className="reveal" style={{ flex: "1 1 380px" }}>
            <h2 style={{ margin: "0 0 14px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>Which exam leads where?</h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "#40524F" }}>Your exam decides your counselling track. We guide all three.</p>
          </div>
          <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { e: "NEET UG", c: "MBBS · BDS · BAMS · BHMS · BUMS · BVSc" },
              { e: "NEET PG", c: "MD · MS · DNB" },
              { e: "NEET MDS", c: "MDS" },
            ].map((x) => (
              <div key={x.e} className="lift reveal" style={{ background: "#FFFFFF", borderRadius: 22, padding: "20px 22px", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                <span style={{ background: "#0B2E2C", color: "#FFC94D", fontWeight: 800, fontSize: 14, padding: "8px 14px", borderRadius: 12, fontFamily: display }}>{x.e}</span>
                <span style={{ color: "#14B8A6", fontWeight: 800 }} className="arrow">→</span>
                <span style={{ fontWeight: 700, fontSize: 16 }}>{x.c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 6vw, 96px) 20px" }}>
        <div className="reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#FFC94D", borderRadius: 36, padding: "clamp(32px, 5vw, 64px)", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div className="spinr" style={{ position: "absolute", width: 360, height: 360, right: -100, bottom: -180, border: "2px dashed rgba(11,46,44,.25)", borderRadius: "50%" }} aria-hidden="true" />
          <h2 style={{ position: "relative", margin: 0, flex: "1 1 380px", fontFamily: display, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.05, fontWeight: 800 }}>Picked a course? Let&apos;s find your college.</h2>
          <Link href="/contact" className="btn" style={{ position: "relative", background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
            Get admission guidance <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
