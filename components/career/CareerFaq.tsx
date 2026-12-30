"use client";

import { useState } from "react";
import { display } from "@/lib/data";
import { faqs } from "./content";

export function CareerFaq() {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="reveal" style={{ background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 22, overflow: "hidden" }}>
            <button type="button" aria-expanded={on} aria-controls={`cfaq-${i}`} onClick={() => setOpen(on ? -1 : i)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: "20px 22px", display: "flex", gap: 14, alignItems: "center", font: "inherit" }}>
              <span style={{ flex: 1, fontFamily: display, fontSize: 19, fontWeight: 800, color: "#0B2E2C" }}>{f.q}</span>
              <span style={{ width: 32, height: 32, flex: "none", borderRadius: "50%", background: on ? "#FF6B4A" : "#0B2E2C", color: on ? "#1F0C06" : "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{on ? "−" : "+"}</span>
            </button>
            {on ? (
              <p id={`cfaq-${i}`} className="rise" style={{ margin: 0, padding: "0 22px 22px", color: "#40524F", lineHeight: 1.65 }}>{f.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
