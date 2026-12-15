"use client";

import Link from "next/link";
import { useState } from "react";
import { display } from "@/lib/data";
import { coreDocuments, conditionalDocuments, allDocuments } from "@/lib/documents";

function DocGroup({ title, note, items, done, toggle, accent }: { title: string; note: string; items: string[]; done: Set<string>; toggle: (d: string) => void; accent: string }) {
  return (
    <div style={{ flex: "1 1 340px", minWidth: 0, background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 28, padding: "clamp(20px, 2.4vw, 30px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: accent }} aria-hidden="true" />
        <h3 style={{ margin: 0, fontFamily: display, fontSize: 22, fontWeight: 800 }}>{title}</h3>
      </div>
      <p style={{ margin: "0 0 16px", fontSize: 14, color: "#6B7F7B" }}>{note}</p>
      <div style={{ display: "grid", gap: 4 }}>
        {items.map((d) => {
          const on = done.has(d);
          return (
            <label key={d} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "9px 10px", borderRadius: 12, cursor: "pointer", background: on ? "#E6F4EF" : "transparent", transition: "background .2s" }}>
              <input type="checkbox" checked={on} onChange={() => toggle(d)} style={{ width: 18, height: 18, marginTop: 2, accentColor: "#0D9488", flex: "none" }} />
              <span style={{ fontSize: 15, lineHeight: 1.5, color: on ? "#6B7F7B" : "#0B2E2C", textDecoration: on ? "line-through" : "none" }}>{d}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function DocumentChecklist() {
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const toggle = (d: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });
  const coreReady = coreDocuments.filter((d) => done.has(d)).length;

  return (
    <section id="documents" style={{ background: "#E6F4EF" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-end", justifyContent: "space-between", marginBottom: 32 }}>
          <div style={{ maxWidth: 640 }}>
            <p style={{ margin: "0 0 12px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>MCC &amp; state-wise</p>
            <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(32px, 3.8vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>
              Candidate document <span style={{ color: "#FF6B4A" }}>checklist</span>
            </h2>
            <p style={{ margin: "14px 0 0", fontSize: 17, lineHeight: 1.6, color: "#40524F" }}>
              Keep these ready before registration and reporting day. Tick them off as you go.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#0B2E2C", color: "#FFFFFF", borderRadius: 20, padding: "14px 20px" }}>
            <span style={{ fontFamily: display, fontSize: 30, fontWeight: 800, color: "#FFC94D" }}>{done.size}/{allDocuments.length}</span>
            <span style={{ fontSize: 14, lineHeight: 1.4, color: "#B9D6CE" }}>
              ready
              <br />
              {coreReady === coreDocuments.length ? "All core documents done" : `${coreDocuments.length - coreReady} core left`}
            </span>
            {done.size > 0 ? (
              <button type="button" onClick={() => setDone(new Set())} style={{ background: "none", border: "1px solid rgba(255,255,255,.3)", color: "#FFFFFF", borderRadius: 999, padding: "6px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Reset</button>
            ) : null}
          </div>
        </div>

        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
          <DocGroup title="Every candidate" note="Needed by all candidates in MCC and state counselling." items={coreDocuments} done={done} toggle={toggle} accent="#14B8A6" />
          <DocGroup title="If it applies to you" note="Depends on your quota, category and state rules." items={conditionalDocuments} done={done} toggle={toggle} accent="#FF6B4A" />
        </div>

        <p className="reveal" style={{ margin: "24px 0 0", fontSize: 14, lineHeight: 1.6, color: "#40524F" }}>
          Your allotted college or state authority may ask for more. Not sure what applies to you?{" "}
          <Link href="/contact" style={{ color: "#0D9488", fontWeight: 700 }}>Ask a counsellor</Link>.
        </p>
      </div>
    </section>
  );
}
