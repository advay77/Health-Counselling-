"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { display } from "@/lib/data";
import { faqCategories, faqs, type FaqBlock } from "@/lib/faqs";
import { ChatIcon, MailIcon, PhoneIcon } from "./Icons";

const ENQUIRY_EMAIL = "aatryeconsulting@gmail.com";
const ENQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${ENQUIRY_EMAIL}`;

const field: CSSProperties = { font: "inherit", padding: 14, borderRadius: 14, border: "1.5px solid rgba(255,255,255,.2)", background: "rgba(255,255,255,.08)", color: "#FFFFFF" };

function Checklist({ items }: { items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;
  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 16, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <span style={{ fontWeight: 700, color: "#0B2E2C" }}>{count} of {items.length} prepared</span>
        <button type="button" onClick={() => setDone(items.map(() => false))} style={{ background: "none", border: "none", color: "#0D9488", fontWeight: 700, cursor: "pointer" }}>Reset</button>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {items.map((item, i) => (
          <label key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: done[i] ? "#6B7F7B" : "#0B2E2C", cursor: "pointer" }}>
            <input type="checkbox" checked={done[i]} onChange={() => setDone((prev) => prev.map((v, n) => (n === i ? !v : v)))} style={{ marginTop: 3 }} />
            <span style={{ textDecoration: done[i] ? "line-through" : "none" }}>{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function FaqAnswer({ blocks }: { blocks: FaqBlock[] }) {
  return (
    <div className="rise" style={{ padding: "0 22px 22px", display: "grid", gap: 12 }}>
      {blocks.map((block, i) => {
        if (block.type === "p") return <p key={i} style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#40524F" }}>{block.text}</p>;
        if (block.type === "note") return <p key={i} style={{ margin: 0, padding: "12px 14px", background: "#FFF4F0", borderLeft: "3px solid #FF6B4A", borderRadius: 12, fontSize: 15, lineHeight: 1.65, color: "#1F0C06" }}>{block.text}</p>;
        if (block.type === "ul" || block.type === "ol") {
          const Tag = block.type === "ol" ? "ol" : "ul";
          return (
            <Tag key={i} style={{ margin: 0, paddingLeft: 22, display: "grid", gap: 8, fontSize: 15, lineHeight: 1.65, color: "#40524F" }}>
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </Tag>
          );
        }
        if (block.type === "checklist") return <Checklist key={i} items={block.items} />;
        if (block.type !== "table") return null;
        return (
          <div key={i} style={{ overflowX: "auto", borderRadius: 14, border: "1px solid #E3EEEA" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, minWidth: 420 }}>
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header || "blank"} style={{ textAlign: "left", padding: "10px 12px", background: "#0B2E2C", color: "#FFFFFF", fontWeight: 700 }}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
                      <td key={c} style={{ padding: "10px 12px", borderTop: "1px solid #E3EEEA", verticalAlign: "top", color: "#0B2E2C", lineHeight: 1.5, background: "#FFFFFF" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

export function ContactPage() {
  const [step, setStep] = useState(1);
  const [cat, setCat] = useState(0);
  const [faq, setFaq] = useState(0);
  const [who, setWho] = useState("");
  const [exam, setExam] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [rank, setRank] = useState("");
  const [formError, setFormError] = useState("");
  const [waLink, setWaLink] = useState("");
  const [sending, setSending] = useState(false);
  const list = faqs.map((f, i) => ({ ...f, i })).filter((f) => cat === 0 || f.c === cat);

  async function sendEnquiry(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || cleanPhone.replace(/\D/g, "").length < 10) {
      setFormError("Please enter your name and a 10-digit mobile number.");
      return;
    }
    const details = {
      Who: who || "Not selected",
      Counselling: exam || "Not selected",
      Name: cleanName,
      Phone: cleanPhone,
      "NEET rank or score": rank.trim() || "Not shared",
    };
    const text = ["New website enquiry", ...Object.entries(details).map(([k, v]) => `${k}: ${v}`)].join("\n");
    setWaLink(`https://wa.me/919211203953?text=${encodeURIComponent(text)}`);
    setFormError("");
    setSending(true);
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New website enquiry from ${cleanName}`,
          _template: "table",
          _captcha: "false",
          ...details,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      if (!res.ok || String(data?.success) !== "true") throw new Error(data?.message || `HTTP ${res.status}`);
      setStep(4);
    } catch {
      setFormError("We couldn't send your enquiry right now. Please try again, or send it to us on WhatsApp.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 460, height: 460, right: -140, top: -120, background: "#FFE3D6" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(48px, 6vw, 88px) 20px 24px" }}>
          <p className="rise" style={{ margin: "0 0 14px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>Contact</p>
          <h1 className="rise d1" style={{ margin: 0, fontFamily: display, fontSize: "clamp(48px, 6.4vw, 96px)", lineHeight: 0.98, fontWeight: 800, letterSpacing: -2 }}>
            Let&apos;s talk<span style={{ color: "#FF6B4A" }}>.</span><span className="caret" style={{ color: "#14B8A6" }}>_</span>
          </h1>
          <p className="rise d2" style={{ margin: "18px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#40524F", maxWidth: 540 }}>The first call is free. Pick the way that suits you.</p>
          <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 16 }}>
            <a href="tel:+919211203953" className="lift rise d2" style={{ textDecoration: "none", color: "#0B2E2C", background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 24, padding: 22, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ width: 50, height: 50, flex: "none", borderRadius: 16, background: "#CDEFE4", display: "flex", alignItems: "center", justifyContent: "center" }}><PhoneIcon color="#0B2E2C" size={22} /></span>
              <span>
                <span style={{ display: "block", fontSize: 13, color: "#6B7F7B" }}>Call us</span>
                <span style={{ display: "block", fontWeight: 700, fontSize: 16 }}>+91 92112 03953</span>
              </span>
            </a>
            <a href="https://wa.me/919211203953" className="lift rise d3" style={{ textDecoration: "none", color: "#0B2E2C", background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 24, padding: 22, display: "flex", gap: 14, alignItems: "center" }}>
              <span className="pulse" style={{ width: 50, height: 50, flex: "none", borderRadius: 16, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}><ChatIcon size={22} /></span>
              <span>
                <span style={{ display: "block", fontSize: 13, color: "#6B7F7B" }}>WhatsApp</span>
                <span style={{ display: "block", fontWeight: 700, fontSize: 16 }}>Chat with a counsellor</span>
              </span>
            </a>
            <a href="mailto:aatryeconsulting@gmail.com" className="lift rise d4" style={{ textDecoration: "none", color: "#0B2E2C", background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 24, padding: 22, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ width: 50, height: 50, flex: "none", borderRadius: 16, background: "#FFEFC2", display: "flex", alignItems: "center", justifyContent: "center" }}><MailIcon /></span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 13, color: "#6B7F7B" }}>Email</span>
                <span style={{ display: "block", fontWeight: 700, fontSize: 15, wordBreak: "break-all" }}>aatryeconsulting@gmail.com</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(40px, 5vw, 72px) 20px", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <div className="reveal" style={{ flex: "3 1 460px", minWidth: 0, background: "#0B2E2C", color: "#FFFFFF", borderRadius: 32, padding: "clamp(24px, 3.4vw, 44px)", position: "relative", overflow: "hidden" }}>
          <div className="glow" style={{ position: "absolute", width: 420, height: 420, right: -160, top: -160, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.4), transparent 65%)" }} aria-hidden="true" />
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, color: "#86A9A0", fontWeight: 600 }}>
              <span>Quick enquiry</span>
              <span>Step {Math.min(step, 3)} of 3</span>
            </div>
            <div style={{ height: 6, background: "rgba(255,255,255,.12)", borderRadius: 99, margin: "12px 0 28px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(Math.min(step, 3) / 3) * 100}%`, background: "linear-gradient(90deg, #14B8A6, #FFC94D)", borderRadius: 99, transition: "width .5s cubic-bezier(.2,.7,.2,1)" }} />
            </div>

            {step === 1 && (
              <div className="rise">
                <h2 style={{ margin: "0 0 18px", fontFamily: display, fontSize: "clamp(26px, 2.6vw, 36px)", fontWeight: 800 }}>Who&apos;s asking?</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 12 }}>
                  {[
                    { k: "Student", d: "I am preparing or have my result" },
                    { k: "Parent", d: "I am asking for my child" },
                  ].map((w) => (
                    <button key={w.k} type="button" onClick={() => { setWho(w.k); setStep(2); }} className="lift" style={{ textAlign: "left", cursor: "pointer", background: who === w.k ? "rgba(20,184,166,.22)" : "rgba(255,255,255,.06)", border: "1.5px solid rgba(255,255,255,.18)", borderRadius: 20, padding: 20, color: "#FFFFFF" }}>
                      <span style={{ display: "block", fontFamily: display, fontSize: 22, fontWeight: 800 }}>{w.k}</span>
                      <span style={{ display: "block", marginTop: 4, fontSize: 14, color: "#B9D6CE" }}>{w.d}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="rise">
                <h2 style={{ margin: "0 0 18px", fontFamily: display, fontSize: "clamp(26px, 2.6vw, 36px)", fontWeight: 800 }}>Which counselling?</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: 12 }}>
                  {["NEET UG", "NEET PG", "NEET MDS", "Not sure yet"].map((k) => (
                    <button key={k} type="button" onClick={() => { setExam(k); setStep(3); }} className="lift" style={{ cursor: "pointer", background: exam === k ? "rgba(20,184,166,.22)" : "rgba(255,255,255,.06)", border: "1.5px solid rgba(255,255,255,.18)", borderRadius: 18, padding: 18, color: "#FFFFFF", fontWeight: 700, fontSize: 16 }}>{k}</button>
                  ))}
                </div>
                <button type="button" onClick={() => setStep(1)} style={{ marginTop: 18, background: "none", border: "none", color: "#86A9A0", cursor: "pointer", fontWeight: 600 }}>← Back</button>
              </div>
            )}

            {step === 3 && (
              <form className="rise" onSubmit={sendEnquiry} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 14 }}>
                <h2 style={{ gridColumn: "1 / -1", margin: "0 0 4px", fontFamily: display, fontSize: "clamp(26px, 2.6vw, 36px)", fontWeight: 800 }}>Where can we reach you?</h2>
                <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, color: "#D7F0E8" }}>Full name<input required value={name} onChange={(e) => setName(e.target.value)} type="text" style={field} /></label>
                <label style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, color: "#D7F0E8" }}>Phone<input required value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="10-digit mobile" style={field} /></label>
                <label style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, color: "#D7F0E8" }}>NEET rank or score (optional)<input value={rank} onChange={(e) => setRank(e.target.value)} type="text" style={field} /></label>
                {formError ? (
                  <p role="alert" style={{ gridColumn: "1 / -1", margin: 0, color: "#FFC94D", fontSize: 14 }}>
                    {formError}
                    {waLink ? <> <a href={waLink} target="_blank" rel="noopener noreferrer" style={{ color: "#FFFFFF", fontWeight: 700 }}>Open WhatsApp</a></> : null}
                  </p>
                ) : null}
                <div style={{ gridColumn: "1 / -1", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
                  <button type="button" onClick={() => setStep(2)} style={{ background: "none", border: "none", color: "#86A9A0", cursor: "pointer", fontWeight: 600 }}>← Back</button>
                  <button type="submit" disabled={sending} className="btn shine" style={{ fontWeight: 700, background: "#FF6B4A", color: "#1F0C06", border: "none", borderRadius: 999, padding: "15px 26px", cursor: sending ? "wait" : "pointer", opacity: sending ? 0.7 : 1 }}>{sending ? "Sending…" : "Send enquiry →"}</button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="pop" style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ position: "relative", width: 86, height: 86, margin: "0 auto 18px" }}>
                  <span className="ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#14B8A6" }} />
                  <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#14B8A6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#04201C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path className="draw" d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                </div>
                <h2 style={{ margin: "0 0 8px", fontFamily: display, fontSize: 32, fontWeight: 800 }}>Enquiry received</h2>
                <p style={{ margin: "0 0 20px", color: "#B9D6CE" }}>Thank you. A counsellor will call you back soon. Want a faster reply? Message us on WhatsApp too.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn shine" style={{ fontWeight: 700, background: "#25D366", color: "#04201C", borderRadius: 999, padding: "15px 26px", textDecoration: "none" }}>Chat on WhatsApp</a>
                  <button type="button" onClick={() => { setStep(1); setWho(""); setExam(""); setName(""); setPhone(""); setRank(""); setFormError(""); setWaLink(""); }} style={{ background: "none", border: "1.5px solid rgba(255,255,255,.3)", color: "#FFFFFF", borderRadius: 999, padding: "12px 20px", cursor: "pointer", fontWeight: 600 }}>Start again</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: "2 1 300px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="lift reveal" style={{ background: "#FFC94D", borderRadius: 28, padding: 26 }}>
            <p style={{ margin: "0 0 12px", fontFamily: display, fontSize: 22, fontWeight: 800 }}>Working hours</p>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.8, fontWeight: 600 }}>Mon–Sat · 9 AM – 7 PM<br />Sunday · 10 AM – 2 PM</p>
          </div>
          <div className="lift reveal" style={{ background: "#FFFFFF", border: "1.5px solid #E3EEEA", borderRadius: 28, padding: 26, flex: 1 }}>
            <p style={{ margin: "0 0 12px", fontFamily: display, fontSize: 22, fontWeight: 800 }}>Find us</p>
            <p style={{ margin: "0 0 16px", fontSize: 16, color: "#40524F" }}>Delhi, India</p>
            <div style={{ position: "relative", height: 150, borderRadius: 20, background: "#E6F4EF", overflow: "hidden" }} aria-hidden="true">
              <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(#D2EAE2 1px, transparent 1px), linear-gradient(90deg, #D2EAE2 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
              <span className="ring" style={{ position: "absolute", left: "50%", top: "50%", width: 40, height: 40, margin: "-20px 0 0 -20px", borderRadius: "50%", background: "#FF6B4A" }} />
              <span className="float" style={{ position: "absolute", left: "50%", top: "50%", width: 22, height: 22, margin: "-11px 0 0 -11px", borderRadius: "50%", background: "#FF6B4A", border: "4px solid #FFFFFF" }} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#FFFFFF" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <h2 className="reveal" style={{ margin: "0 0 20px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800, textAlign: "center" }}>Questions parents ask</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 28 }}>
            {faqCategories.map((k, i) => (
              <button key={k} type="button" onClick={() => { setCat(i); setFaq(-1); }} style={{ fontWeight: i === cat ? 700 : 600, fontSize: 14, padding: "10px 18px", borderRadius: 999, cursor: "pointer", border: i === cat ? "none" : "1.5px solid #E3EEEA", background: i === cat ? "#0B2E2C" : "#FFFFFF", color: i === cat ? "#FFFFFF" : "#40524F" }}>{k}</button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {list.map((f) => {
              const isOpen = faq === f.i;
              return (
                <div key={f.q} className="reveal" style={{ background: "#FBF8F3", borderRadius: 22, overflow: "hidden" }}>
                  <button type="button" onClick={() => setFaq(isOpen ? -1 : f.i)} style={{ width: "100%", background: "none", border: "none", padding: "20px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, textAlign: "left", cursor: "pointer", fontSize: "clamp(16px, 1.4vw, 18px)", fontWeight: 700, color: "#0B2E2C" }}>
                    {f.q}
                    <span style={{ width: 34, height: 34, flex: "none", borderRadius: "50%", background: "#FF6B4A", color: "#1F0C06", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, transition: "transform .35s", transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                  </button>
                  {isOpen && <FaqAnswer blocks={f.blocks} />}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
