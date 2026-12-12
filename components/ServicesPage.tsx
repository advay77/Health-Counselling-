"use client";

import Link from "next/link";
import { useState } from "react";
import { costs, display, quotas, services } from "@/lib/data";
import { Packages } from "./Packages";

export function ServicesPage() {
  const [open, setOpen] = useState(0);
  const [quota, setQuota] = useState(0);
  const cur = quotas[quota];

  return (
    <>
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 460, height: 460, right: -100, top: -120, background: "#CDEFE4" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(40px, 6vw, 88px) 20px clamp(48px, 6vw, 80px)", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <p className="rise" style={{ margin: "0 0 14px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>Services</p>
            <h1 className="rise d1" style={{ margin: 0, fontFamily: display, fontSize: "clamp(40px, 5vw, 72px)", lineHeight: 1.02, fontWeight: 800, letterSpacing: -1.2 }}>
              One team for <span style={{ color: "#FF6B4A" }}>every route</span> to your seat.
            </h1>
            <p className="rise d2" style={{ margin: "20px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#40524F", maxWidth: 560 }}>
              From the first college list to reporting day, we handle planning, documents and choice filling with you.
            </p>
          </div>
          <div className="pop d2" style={{ flex: "1 1 340px", minWidth: 0 }}>
            <svg viewBox="0 0 560 320" style={{ width: "100%", maxWidth: 560, height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label="Routes from NEET rank to a medical seat">
              <path className="draw" d="M48 230 C 140 230, 150 148, 200 148" stroke="#14B8A6" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path className="draw" d="M48 230 C 150 230, 170 48, 280 48" stroke="#FF6B4A" strokeWidth="4" fill="none" strokeLinecap="round" style={{ animationDelay: ".8s" }} />
              <path className="draw" d="M48 230 C 170 240, 240 268, 330 268" stroke="#FFC94D" strokeWidth="4" fill="none" strokeLinecap="round" style={{ animationDelay: "1.2s" }} />
              <circle cx="48" cy="230" r="16" fill="#0B2E2C" />
              <text x="48" y="268" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0B2E2C" fontFamily="Plus Jakarta Sans">Rank</text>
              <rect x="188" y="118" width="248" height="52" rx="26" fill="#FFFFFF" stroke="#14B8A6" strokeWidth="2" />
              <text x="312" y="140" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0B2E2C" fontFamily="Plus Jakarta Sans">State quota</text>
              <text x="312" y="158" textAnchor="middle" fontSize="12" fontWeight="600" fill="#40524F" fontFamily="Plus Jakarta Sans">(government/private)</text>
              <rect x="268" y="26" width="196" height="40" rx="20" fill="#FFFFFF" stroke="#FF6B4A" strokeWidth="2" />
              <text x="366" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B2E2C" fontFamily="Plus Jakarta Sans">MCC (AIQ/Deemed)</text>
              <rect x="328" y="248" width="176" height="40" rx="20" fill="#FFFFFF" stroke="#FFC94D" strokeWidth="2" />
              <text x="416" y="273" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0B2E2C" fontFamily="Plus Jakarta Sans">Management/NRI</text>
            </svg>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(24px, 4vw, 48px) 20px clamp(72px, 8vw, 112px)" }}>
        <div className="reveal" style={{ marginBottom: 28 }}>
          <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>What we handle</h2>
          <p style={{ margin: "10px 0 0", color: "#40524F" }}>Tap a service to see what&apos;s included.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: 16, alignItems: "start" }}>
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.t} className="reveal" style={{ background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 24, overflow: "hidden" }}>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 24, display: "flex", gap: 16, alignItems: "center" }}>
                  <span style={{ width: 52, height: 52, flex: "none", borderRadius: 16, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: display, fontSize: 22, fontWeight: 800, color: "#0B2E2C" }}>0{i + 1}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", fontFamily: display, fontSize: 21, fontWeight: 800, color: "#0B2E2C" }}>{s.t}</span>
                    <span style={{ display: "block", marginTop: 4, fontSize: 14, color: "#40524F", lineHeight: 1.5 }}>{s.d}</span>
                  </span>
                  <span style={{ width: 36, height: 36, flex: "none", borderRadius: "50%", background: "#0B2E2C", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="rise" style={{ padding: "0 24px 24px 92px", display: "flex", flexDirection: "column", gap: 10 }}>
                    {s.pts.map((p) => (
                      <div key={p} style={{ display: "flex", gap: 10, fontSize: 15, color: "#0B2E2C" }}>
                        <span style={{ color: "#0D9488", fontWeight: 800 }}>✓</span>
                        {p}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ background: "#0B2E2C", color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
        <div className="glow" style={{ position: "absolute", width: 640, height: 640, right: -200, top: -260, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.32), transparent 65%)" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <p className="reveal" style={{ margin: "0 0 10px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#FFC94D", fontWeight: 700 }}>Quota explorer</p>
          <h2 className="reveal" style={{ margin: "0 0 28px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>Which quota fits you?</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
            {quotas.map((q, i) => (
              <button key={q.k} type="button" onClick={() => setQuota(i)} style={{ fontWeight: i === quota ? 700 : 600, fontSize: 15, padding: "12px 20px", borderRadius: 999, cursor: "pointer", border: i === quota ? "none" : "1px solid #2E6B63", background: i === quota ? "#FFC94D" : "transparent", color: i === quota ? "#0B2E2C" : "#D7F0E8" }}>
                {q.k}
              </button>
            ))}
          </div>
          <div key={quota} className="pop" style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 28, padding: "clamp(22px, 3vw, 36px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
            <div style={{ gridColumn: "1 / -1" }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: display, fontSize: "clamp(24px, 2.4vw, 32px)", fontWeight: 800 }}>{cur.name}</h3>
              <p style={{ margin: 0, color: "#B9D6CE", lineHeight: 1.65 }}>{cur.note}</p>
            </div>
            <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 18, padding: 18 }}><p style={{ margin: 0, fontSize: 13, color: "#86A9A0" }}>Seats</p><p style={{ margin: "6px 0 0", fontSize: 19, fontWeight: 700 }}>{cur.seats}</p></div>
            <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 18, padding: 18 }}><p style={{ margin: 0, fontSize: 13, color: "#86A9A0" }}>Conducted by</p><p style={{ margin: "6px 0 0", fontSize: 19, fontWeight: 700 }}>{cur.by}</p></div>
            <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 18, padding: 18 }}><p style={{ margin: 0, fontSize: 13, color: "#86A9A0" }}>Who can apply</p><p style={{ margin: "6px 0 0", fontSize: 17, fontWeight: 700, lineHeight: 1.4 }}>{cur.who}</p></div>
          </div>
        </div>
      </section>

      <Packages />

      <section style={{ background: "#E6F4EF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <h2 className="reveal" style={{ margin: "0 0 8px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>What MBBS costs in India</h2>
          <p className="reveal" style={{ margin: "0 0 28px", color: "#40524F" }}>Approximate annual fees by college type.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 16 }}>
            {costs.map((c) => (
              <div key={c.t} className="lift reveal-pop" style={{ background: "#FFFFFF", borderRadius: 22, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>{c.t}</p>
                <p style={{ margin: 0, fontFamily: display, fontSize: 24, fontWeight: 800, color: "#0D9488" }}>{c.v}</p>
                <div style={{ height: 8, background: "#E6F4EF", borderRadius: 99, overflow: "hidden" }}>
                  <div className="grow" style={{ height: "100%", width: c.w, background: "linear-gradient(90deg, #14B8A6, #FF6B4A)", borderRadius: 99 }} />
                </div>
              </div>
            ))}
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 13, color: "#6B7F7B" }}>Bar length shows the relative cost level, not an exact scale.</p>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 6vw, 96px) 20px" }}>
        <div className="reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#FF6B4A", borderRadius: 36, padding: "clamp(32px, 5vw, 64px)", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div className="spin" style={{ position: "absolute", width: 380, height: 380, right: -120, top: -150, border: "2px dashed rgba(31,12,6,.25)", borderRadius: "50%" }} aria-hidden="true" />
          <h2 style={{ position: "relative", margin: 0, flex: "1 1 380px", fontFamily: display, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.05, fontWeight: 800, color: "#1F0C06" }}>Not sure which service you need? Ask us.</h2>
          <Link href="/contact" className="btn" style={{ position: "relative", background: "#0B2E2C", color: "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
            Book free call <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
