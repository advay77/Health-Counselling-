"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { display } from "@/lib/data";
import { educationLevels, languages, streams } from "./content";

type Pkg = { slug: string; name: string; price: string };

const field: CSSProperties = { font: "inherit", padding: 14, borderRadius: 14, border: "1.5px solid rgba(255,255,255,.2)", background: "rgba(255,255,255,.08)", color: "#FFFFFF", width: "100%", boxSizing: "border-box" };
const selectField: CSSProperties = { ...field, appearance: "auto" };
const labelStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600, color: "#D7F0E8" };
const optionStyle: CSSProperties = { color: "#0B2E2C", background: "#FFFFFF" };
const backBtn: CSSProperties = { background: "none", border: "none", color: "#86A9A0", cursor: "pointer", fontWeight: 600, font: "inherit" };
const nextBtn: CSSProperties = { fontWeight: 700, background: "#FF6B4A", color: "#1F0C06", border: "none", borderRadius: 999, padding: "15px 26px", cursor: "pointer", font: "inherit" };
const grid: CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: 14 };
const STEPS = ["Student", "Contact", "Career needs", "Consent"];

const empty = {
  studentName: "", dateOfBirth: "", educationLevel: "", institution: "", board: "", stream: "",
  studentPhone: "", email: "", parentName: "", parentPhone: "",
  careerField: "", concern: "", preferredPackage: "", sessionLanguage: "", message: "",
  consentPrivacy: false, consentTerms: false, consentParent: false, consentMarketing: false, company: "",
};

function ageFrom(dob: string) {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) age--;
  return age;
}

export function CareerForm({ packages }: { packages: Pkg[] }) {
  const params = useSearchParams();
  const [f, setF] = useState(empty);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const stepRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // A package or class chosen elsewhere on the page arrives in the URL (?package=… or ?level=…).
  useEffect(() => {
    const pkg = params.get("package");
    const level = params.get("level");
    setF((v) => ({
      ...v,
      preferredPackage: pkg && packages.some((p) => p.slug === pkg) ? pkg : v.preferredPackage,
      educationLevel: level && educationLevels.includes(level) ? level : v.educationLevel,
    }));
  }, [params, packages]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    stepRef.current?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
  }, [step]);

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));
  const tick = (k: keyof typeof empty) => (e: { target: { checked: boolean } }) => setF((v) => ({ ...v, [k]: e.target.checked }));

  const age = ageFrom(f.dateOfBirth);
  const minor = (age !== null && age < 18) || ["Class 9", "Class 10", "Class 11", "Class 12"].includes(f.educationLevel);
  const digits = (s: string) => s.replace(/\D/g, "");

  const next = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (step === 1 && (f.studentName.trim().length < 2 || !f.educationLevel)) return setError("Please add the student's name and current class.");
    if (step === 2) {
      if (digits(f.studentPhone).length < 10) return setError("Please enter a 10-digit mobile number.");
      if (minor && (f.parentName.trim().length < 2 || digits(f.parentPhone).length < 10)) return setError("For students under 18, please add a parent or guardian's name and mobile number.");
    }
    setStep((s) => s + 1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!f.consentPrivacy || !f.consentTerms) return setError("Please accept the Privacy Policy and Terms to continue.");
    if (minor && !f.consentParent) return setError("A parent or guardian needs to agree for students under 18.");
    setSending(true);
    try {
      const res = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vertical: "career", ...f, details: age !== null ? { age: String(age) } : {} }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      setReference(data.reference);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ background: "#0B2E2C", color: "#FFFFFF", borderRadius: 32, padding: "clamp(24px, 3.4vw, 44px)", position: "relative", overflow: "hidden" }}>
      <div className="glow" style={{ position: "absolute", width: 420, height: 420, right: -160, top: -180, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.35), transparent 65%)" }} aria-hidden="true" />
      <div ref={stepRef} style={{ position: "relative" }}>
        {step <= 4 && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#86A9A0", marginBottom: 10 }}>
              <span>Step {step} of 4 · {STEPS[step - 1]}</span>
              <span>Takes about 2 minutes</span>
            </div>
            <div style={{ height: 6, background: "rgba(255,255,255,.1)", borderRadius: 99, overflow: "hidden", marginBottom: 26 }}>
              <div style={{ height: "100%", width: `${(step / 4) * 100}%`, background: "linear-gradient(90deg, #14B8A6, #FFC94D)", borderRadius: 99, transition: "width .5s cubic-bezier(.2,.7,.2,1)" }} />
            </div>
          </>
        )}

        {step === 1 && (
          <form onSubmit={next} className="rise" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <h3 tabIndex={-1} style={{ margin: 0, fontFamily: display, fontSize: 26, fontWeight: 800, outline: "none" }}>About the student</h3>
            <div style={grid}>
              <label style={labelStyle}>Student name *<input required value={f.studentName} onChange={set("studentName")} autoComplete="name" style={field} /></label>
              <label style={labelStyle}>Date of birth<input type="date" value={f.dateOfBirth} onChange={set("dateOfBirth")} style={{ ...field, colorScheme: "dark" }} /></label>
              <label style={labelStyle}>Current class / level *
                <select required value={f.educationLevel} onChange={set("educationLevel")} style={selectField}>
                  <option value="" style={optionStyle}>Choose…</option>
                  {educationLevels.map((l) => <option key={l} style={optionStyle}>{l}</option>)}
                </select>
              </label>
              <label style={labelStyle}>Current stream
                <select value={f.stream} onChange={set("stream")} style={selectField}>
                  <option value="" style={optionStyle}>Choose…</option>
                  {streams.map((s) => <option key={s} style={optionStyle}>{s}</option>)}
                </select>
              </label>
              <label style={labelStyle}>School / college name<input value={f.institution} onChange={set("institution")} style={field} /></label>
              <label style={labelStyle}>Board / university<input value={f.board} onChange={set("board")} placeholder="CBSE, ICSE, state board…" style={field} /></label>
            </div>
            <Actions error={error}><button type="submit" className="btn shine" style={nextBtn}>Next →</button></Actions>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={next} className="rise" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <h3 tabIndex={-1} style={{ margin: 0, fontFamily: display, fontSize: 26, fontWeight: 800, outline: "none" }}>How we reach you</h3>
            <div style={grid}>
              <label style={labelStyle}>Student mobile *<input required inputMode="tel" autoComplete="tel" value={f.studentPhone} onChange={set("studentPhone")} placeholder="10-digit number" style={field} /></label>
              <label style={labelStyle}>Email<input type="email" autoComplete="email" value={f.email} onChange={set("email")} style={field} /></label>
              <label style={labelStyle}>Parent / guardian name{minor ? " *" : ""}<input required={minor} value={f.parentName} onChange={set("parentName")} style={field} /></label>
              <label style={labelStyle}>Parent / guardian mobile{minor ? " *" : ""}<input required={minor} inputMode="tel" value={f.parentPhone} onChange={set("parentPhone")} style={field} /></label>
            </div>
            {minor ? <p style={{ margin: 0, fontSize: 13, color: "#9FD8C8" }}>For students under 18 we also need a parent or guardian&apos;s details.</p> : null}
            <Actions error={error} back={() => setStep(1)}><button type="submit" className="btn shine" style={nextBtn}>Next →</button></Actions>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={next} className="rise" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <h3 tabIndex={-1} style={{ margin: 0, fontFamily: display, fontSize: 26, fontWeight: 800, outline: "none" }}>What do you need help with?</h3>
            <div style={grid}>
              <label style={labelStyle}>Preferred career field (if known)<input value={f.careerField} onChange={set("careerField")} placeholder="e.g. design, engineering, law" style={field} /></label>
              <label style={labelStyle}>Preferred service
                <select value={f.preferredPackage} onChange={set("preferredPackage")} style={selectField}>
                  <option value="" style={optionStyle}>Not sure yet</option>
                  {packages.map((p) => <option key={p.slug} value={p.slug} style={optionStyle}>{p.name} · {p.price}</option>)}
                </select>
              </label>
              <label style={labelStyle}>Session language
                <select value={f.sessionLanguage} onChange={set("sessionLanguage")} style={selectField}>
                  <option value="" style={optionStyle}>Choose…</option>
                  {languages.map((l) => <option key={l} style={optionStyle}>{l}</option>)}
                </select>
              </label>
            </div>
            <label style={labelStyle}>Main concern or confusion<textarea value={f.concern} onChange={set("concern")} maxLength={1500} rows={3} placeholder="e.g. Science or Commerce after Class 10?" style={{ ...field, resize: "vertical" }} /></label>
            <label style={labelStyle}>Anything else we should know<textarea value={f.message} onChange={set("message")} maxLength={3000} rows={2} style={{ ...field, resize: "vertical" }} /></label>
            <Actions error={error} back={() => setStep(2)}><button type="submit" className="btn shine" style={nextBtn}>Next →</button></Actions>
          </form>
        )}

        {step === 4 && (
          <form onSubmit={submit} className="rise" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3 tabIndex={-1} style={{ margin: 0, fontFamily: display, fontSize: 26, fontWeight: 800, outline: "none" }}>Almost done</h3>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
            <Check checked={f.consentPrivacy} onChange={tick("consentPrivacy")}>I have read and accept the <Link href="/privacy-policy/" style={{ color: "#5EEAD4" }}>Privacy Policy</Link>. *</Check>
            <Check checked={f.consentTerms} onChange={tick("consentTerms")}>I accept the <Link href="/terms-of-service/" style={{ color: "#5EEAD4" }}>Terms and Conditions</Link>. *</Check>
            {minor ? <Check checked={f.consentParent} onChange={tick("consentParent")}>I am the parent or guardian, or they have agreed to this enquiry. *</Check> : null}
            <Check checked={f.consentMarketing} onChange={tick("consentMarketing")}>Send me useful updates about courses and admissions (optional).</Check>
            <p style={{ margin: 0, fontSize: 13, color: "#86A9A0" }}>We only use these details to counsel the student. We never sell them.</p>
            <Actions error={error} back={() => setStep(3)}>
              <button type="submit" disabled={sending} className="btn shine" style={{ ...nextBtn, cursor: sending ? "wait" : "pointer", opacity: sending ? 0.7 : 1 }}>{sending ? "Sending…" : "Send enquiry →"}</button>
            </Actions>
          </form>
        )}

        {step === 5 && (
          <div className="pop" role="status" style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ width: 72, height: 72, margin: "0 auto 18px", borderRadius: "50%", background: "#14B8A6", color: "#04201C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 800 }}>✓</div>
            <h3 tabIndex={-1} style={{ margin: 0, fontFamily: display, fontSize: 30, fontWeight: 800, outline: "none" }}>Enquiry received</h3>
            <p style={{ margin: "10px 0 0", color: "#B9D6CE" }}>Your reference number</p>
            <p style={{ margin: "6px 0 0", fontFamily: display, fontSize: 28, fontWeight: 800, letterSpacing: 1, color: "#FFC94D" }}>{reference}</p>
            <p style={{ margin: "14px auto 0", maxWidth: 420, color: "#D7F0E8", lineHeight: 1.6 }}>A counsellor will call you soon to complete the profile and book your session. Keep this number handy.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Actions({ error, back, children }: { error: string; back?: () => void; children: React.ReactNode }) {
  return (
    <>
      {error ? <p role="alert" style={{ margin: 0, color: "#FFB4A2", fontWeight: 600, fontSize: 14 }}>{error}</p> : null}
      <div style={{ display: "flex", justifyContent: back ? "space-between" : "flex-end", alignItems: "center", gap: 12, marginTop: 4 }}>
        {back ? <button type="button" onClick={back} style={backBtn}>← Back</button> : null}
        {children}
      </div>
    </>
  );
}

function Check({ checked, onChange, children }: { checked: boolean; onChange: (e: { target: { checked: boolean } }) => void; children: React.ReactNode }) {
  return (
    <label style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15, lineHeight: 1.5, color: "#E6F4EF", cursor: "pointer" }}>
      <input type="checkbox" checked={checked} onChange={onChange} style={{ width: 20, height: 20, marginTop: 2, accentColor: "#14B8A6", flex: "none" }} />
      <span>{children}</span>
    </label>
  );
}
