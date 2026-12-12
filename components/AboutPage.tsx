import Link from "next/link";
import { display } from "@/lib/data";

const why = [
  { n: "01", t: "Honest advice", d: "Clear options from your real rank, with no false promises." },
  { n: "02", t: "Every route covered", d: "State, all-India, deemed, NRI and management planning." },
  { n: "03", t: "Start to reporting", d: "Registration, choice filling, documents and reporting day." },
  { n: "04", t: "Personal attention", d: "One counsellor who knows your case through every round." },
];

const steps = [
  { n: 1, t: "Free first call", d: "We understand your rank, category, home state and budget." },
  { n: 2, t: "Your college list", d: "Likely colleges across quotas, based on past cut-offs." },
  { n: 3, t: "Registration & choices", d: "We register you for each round and fill choices with you." },
  { n: 4, t: "Allotment & upgrades", d: "We review every result and plan upgrades in later rounds." },
  { n: 5, t: "Documents & reporting", d: "Checklists and support until you join your college." },
];

const team = [
  { bg: "#CDEFE4", role: "[Role, e.g. Founder & lead counsellor]" },
  { bg: "#FFE3D6", role: "[Role]" },
  { bg: "#FFEFC2", role: "[Role]" },
];

export function AboutPage() {
  return (
    <>
      <section style={{ position: "relative", overflow: "hidden" }}>
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 480, height: 480, left: -160, top: -100, background: "#FFE3D6" }} aria-hidden="true" />
        <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 380, height: 380, right: -120, bottom: -140, background: "#CDEFE4", animationDelay: "-5s" }} aria-hidden="true" />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "clamp(48px, 7vw, 104px) 20px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <p className="rise" style={{ margin: "0 0 16px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: "#0D9488", fontWeight: 700 }}>About Aatrye</p>
            <h1 style={{ margin: 0, fontFamily: display, fontSize: "clamp(52px, 7vw, 104px)", lineHeight: 0.95, fontWeight: 800, letterSpacing: -2 }}>
              <span className="rise d1" style={{ display: "block" }}>Dream.</span>
              <span className="rise d2" style={{ display: "block", color: "#0D9488" }}>Plan.</span>
              <span className="rise d3" style={{ display: "block", color: "#FF6B4A" }}>Achieve.</span>
            </h1>
            <p className="rise d4" style={{ margin: "24px 0 0", fontSize: "clamp(16px, 1.4vw, 19px)", lineHeight: 1.65, color: "#40524F", maxWidth: 520 }}>
              Clarity, confidence and honest guidance, so every student can plan the medical career they dream of.
            </p>
          </div>
          <div className="pop d3" style={{ flex: "0 1 380px", minWidth: 0, position: "relative" }}>
            <div className="float" style={{ background: "#FFFFFF", borderRadius: 32, padding: 32, boxShadow: "0 30px 60px -24px rgba(11,46,44,.35)" }}>
              <img src="/logo.webp" alt="Aatrye Consultancy — Empowering career journeys" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <div className="float2" style={{ position: "absolute", left: -18, bottom: -26, background: "#0B2E2C", color: "#FFFFFF", borderRadius: 18, padding: "14px 18px", fontWeight: 700, fontSize: 14 }}>4–5 years guiding aspirants</div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 7vw, 104px) 20px", display: "flex", flexWrap: "wrap", gap: 40 }}>
        <div className="reveal" style={{ flex: "1 1 440px", minWidth: 0 }}>
          <h2 style={{ margin: "0 0 18px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>Who we are</h2>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.8, color: "#2C3E3B" }}>AATRYE is a medical education consultancy with 4–5 years of experience guiding aspiring medical professionals. Our team of medical educators, counsellors and industry experts is passionate about helping students reach their goals.</p>
        </div>
        <div style={{ flex: "1 1 440px", minWidth: 0, display: "grid", gap: 16 }}>
          <div className="tilt reveal" style={{ background: "#0B2E2C", color: "#FFFFFF", borderRadius: 28, padding: 28, position: "relative", overflow: "hidden" }}>
            <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 180, height: 180, right: -60, top: -60, background: "#0D9488", opacity: 0.6 }} aria-hidden="true" />
            <p style={{ position: "relative", margin: "0 0 8px", fontFamily: display, fontSize: 24, fontWeight: 800, color: "#FFC94D" }}>Our mission</p>
            <p style={{ position: "relative", margin: 0, lineHeight: 1.7, color: "#D7F0E8" }}>Honest, transparent and effective guidance, so students make informed decisions about their medical career.</p>
          </div>
          <div className="tilt reveal" style={{ background: "#FF6B4A", color: "#1F0C06", borderRadius: 28, padding: 28, position: "relative", overflow: "hidden" }}>
            <div className="blob" style={{ borderRadius: "50%", position: "absolute", width: 180, height: 180, right: -60, bottom: -70, background: "#FFC94D", opacity: 0.6 }} aria-hidden="true" />
            <p style={{ position: "relative", margin: "0 0 8px", fontFamily: display, fontSize: 24, fontWeight: 800 }}>Our vision</p>
            <p style={{ position: "relative", margin: 0, lineHeight: 1.7 }}>To be the most trusted name in medical education consultancy, known for integrity, expertise and student success.</p>
          </div>
        </div>
      </section>

      <section style={{ background: "#E6F4EF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <h2 className="reveal" style={{ margin: "0 0 36px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>Why families choose us</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 18 }}>
            {why.map((w) => (
              <div key={w.n} className="lift reveal-pop" style={{ background: "#FFFFFF", borderRadius: 26, padding: 26, display: "flex", flexDirection: "column", gap: 12 }}>
                <span style={{ fontFamily: display, fontSize: 48, fontWeight: 800, lineHeight: 1, color: "transparent", WebkitTextStroke: "1.5px #0D9488" }}>{w.n}</span>
                <p style={{ margin: 0, fontFamily: display, fontSize: 21, fontWeight: 800 }}>{w.t}</p>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#40524F" }}>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 880, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
        <h2 className="reveal" style={{ margin: "0 0 36px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800, textAlign: "center" }}>How we work with you</h2>
        <div style={{ position: "relative", paddingLeft: 44 }}>
          <div aria-hidden="true" style={{ position: "absolute", left: 15, top: 8, bottom: 8, width: 3, borderRadius: 3, background: "linear-gradient(#14B8A6, #FF6B4A)" }} />
          {steps.map((s) => (
            <div key={s.n} className="reveal" style={{ position: "relative", padding: "0 0 30px" }}>
              <span style={{ position: "absolute", left: -44, top: 2, width: 33, height: 33, borderRadius: "50%", background: "#FFFFFF", border: "3px solid #14B8A6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#0D9488" }}>{s.n}</span>
              <p style={{ margin: "0 0 6px", fontFamily: display, fontSize: 22, fontWeight: 800 }}>{s.t}</p>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#40524F" }}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#FFFFFF" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 112px) 20px" }}>
          <h2 className="reveal" style={{ margin: "0 0 32px", fontFamily: display, fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: 1.05, fontWeight: 800 }}>Meet the team</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 20 }}>
            {team.map((person) => (
              <div key={person.bg} className="lift reveal" style={{ background: "#FBF8F3", borderRadius: 26, padding: 16 }}>
                <div style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: 18, background: person.bg, display: "flex", alignItems: "center", justifyContent: "center", color: "#2C3E3B", fontSize: 14 }}>Team photo</div>
                <p style={{ margin: "16px 4px 2px", fontFamily: display, fontWeight: 800, fontSize: 20 }}>[Name]</p>
                <p style={{ margin: "0 4px 6px", fontSize: 14, color: "#40524F" }}>{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(56px, 6vw, 96px) 20px" }}>
        <div className="reveal-pop" style={{ position: "relative", overflow: "hidden", background: "#0B2E2C", color: "#FFFFFF", borderRadius: 36, padding: "clamp(32px, 5vw, 64px)", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div className="spin" style={{ position: "absolute", width: 380, height: 380, right: -120, top: -150, border: "2px dashed rgba(255,255,255,.2)", borderRadius: "50%" }} aria-hidden="true" />
          <h2 style={{ position: "relative", margin: 0, flex: "1 1 380px", fontFamily: display, fontSize: "clamp(30px, 3.6vw, 48px)", lineHeight: 1.05, fontWeight: 800 }}>Let&apos;s plan your seat together.</h2>
          <Link href="/contact" className="btn shine" style={{ position: "relative", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "17px 28px", borderRadius: 999 }}>
            Book free call <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
