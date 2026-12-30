"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { news, nav } from "@/lib/data";
import { PhoneIcon } from "./Icons";

function activeKey(path: string) {
  if (path.startsWith("/services")) return "services";
  if (path.startsWith("/courses")) return "courses";
  if (path.startsWith("/career-counselling")) return "career";
  if (path.startsWith("/blog")) return "blog";
  if (path.startsWith("/about")) return "about";
  if (path.startsWith("/contact")) return "contact";
  return "home";
}

export function Header() {
  const path = usePathname();
  const active = activeKey(path);
  const [open, setOpen] = useState(false);
  const loop = [...news, ...news];

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <div style={{ position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ background: "#0B2E2C", color: "#D7F0E8", fontSize: 13, overflow: "hidden", whiteSpace: "nowrap", padding: "9px 0" }}>
        <div className="ticker" style={{ display: "inline-flex", gap: 56 }}>
          {loop.map((t, i) => (
            <span key={i}>
              <span style={{ color: "#FFC94D" }}>●</span> {t}
            </span>
          ))}
        </div>
      </div>
      <div style={{ padding: "14px clamp(12px, 2vw, 24px) 0" }}>
        <header style={{ maxWidth: 1240, margin: "0 auto", background: "rgba(255,255,255,.86)", backdropFilter: "blur(14px)", border: "1px solid #E3EEEA", borderRadius: 22, boxShadow: "0 10px 30px -14px rgba(11,46,44,.25)" }}>
          <div className="hdr-desk" style={{ padding: "10px 12px 10px 20px", display: "flex", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
            <Link href="/" style={{ display: "flex", alignItems: "center" }}>
              <img src="/logo.webp" width={640} height={218} alt="Aatrye Consultancy" style={{ height: 48, width: "auto", display: "block" }} />
            </Link>
            <nav style={{ display: "flex", gap: 6, fontSize: 15, fontWeight: 600 }}>
              {nav.map((n) =>
                n.key === active ? (
                  <Link key={n.key} href={n.href} style={{ color: "#0B2E2C", textDecoration: "none", padding: "10px 16px", borderRadius: 999, background: "#E6F4EF" }}>
                    {n.label}
                  </Link>
                ) : (
                  <Link key={n.key} href={n.href} className="navlink" style={{ color: "#40524F", textDecoration: "none", padding: "10px 16px" }}>
                    {n.label}
                  </Link>
                )
              )}
            </nav>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <a href="tel:+919211203953" style={{ display: "flex", alignItems: "center", gap: 8, color: "#0B2E2C", textDecoration: "none", fontWeight: 600, fontSize: 14, padding: "10px 14px", borderRadius: 999, border: "1px solid #D5E6E0" }}>
                <PhoneIcon />
                92112 03953
              </a>
              <Link href="/contact" className="btn shine" style={{ background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, fontSize: 15, padding: "13px 22px", borderRadius: 999 }}>
                Book free call
              </Link>
            </div>
          </div>
          <div className="hdr-mob">
            <div style={{ padding: "8px 8px 8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Link href="/" style={{ display: "flex", alignItems: "center" }}>
                <img src="/logo.webp" width={640} height={218} alt="Aatrye Consultancy" style={{ height: 38, width: "auto", display: "block" }} />
              </Link>
              <button type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" style={{ width: 46, height: 46, borderRadius: 14, border: "none", background: "#0B2E2C", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                {open ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h10" /></svg>
                )}
              </button>
            </div>
            {open && (
              <nav id="mobile-nav" className="rise" style={{ padding: "6px 14px 16px", display: "flex", flexDirection: "column" }}>
                {nav.map((n) => (
                  <Link key={n.key} href={n.href} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#0B2E2C", textDecoration: "none", fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 24, fontWeight: 700, padding: "12px 4px", borderBottom: "1px dashed #D5E6E0" }}>
                    {n.label}
                    <span style={{ color: "#FF6B4A" }}>→</span>
                  </Link>
                ))}
                <Link href="/contact" className="shine" style={{ marginTop: 14, textAlign: "center", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: 15, borderRadius: 999 }}>
                  Book free call
                </Link>
              </nav>
            )}
          </div>
        </header>
      </div>
    </div>
  );
}
