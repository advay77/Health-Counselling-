import Link from "next/link";
import { display, socialLinks } from "@/lib/data";
import { FacebookIcon, InstagramIcon } from "./Icons";

const socials = [
  { label: "Facebook", href: socialLinks.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: socialLinks.instagram, Icon: InstagramIcon },
];

const words = ["Dream", "Plan", "Achieve", "MBBS", "BDS", "MD / MS", "Dream", "Plan", "Achieve", "MBBS", "BDS", "MD / MS"];

export function Footer() {
  return (
    <footer style={{ background: "#0B2E2C", color: "#B9D6CE", position: "relative", overflow: "hidden" }}>
      <div style={{ overflow: "hidden", whiteSpace: "nowrap", borderBottom: "1px solid #1D4A45", padding: "18px 0" }}>
        <div className="tickerr" style={{ display: "inline-flex", gap: 40, fontFamily: display, fontSize: "clamp(34px, 5vw, 64px)", fontWeight: 800, color: "transparent", WebkitTextStroke: "1.5px #2E6B63" }}>
          {words.map((w, i) => (
            <span key={i}>
              {w} <span style={{ color: "#FF6B4A", WebkitTextStroke: "0" }}>✺</span>
            </span>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "64px 24px 40px", display: "flex", flexWrap: "wrap", gap: "48px 64px", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 300px", maxWidth: 380 }}>
          <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "10px 14px", display: "inline-block" }}>
            <img src="/logo.webp" width={640} height={218} alt="Aatrye Consultancy" style={{ height: 44, width: "auto", display: "block" }} />
          </div>
          <p style={{ margin: "18px 0 22px", fontSize: 15, lineHeight: 1.7 }}>
            NEET UG &amp; PG admission counselling, and career counselling for students from Class 9 to college. From Delhi, online across India.
          </p>
          <Link href="/contact" className="btn shine" style={{ display: "inline-block", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: "14px 22px", borderRadius: 999 }}>
            Book a free call <span className="arrow" style={{ display: "inline-block" }}>→</span>
          </Link>
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Aatrye Counselling on ${label}`} title={label} className="lift" style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #2E6B63", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon color="#FFFFFF" size={18} />
              </a>
            ))}
          </div>
        </div>
        <div style={{ flex: "0 1 160px" }}>
          <p style={{ margin: "0 0 16px", fontWeight: 700, color: "#FFFFFF" }}>Explore</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 15 }}>
            <Link href="/" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Home</Link>
            <Link href="/services" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Medical counselling</Link>
            <Link href="/career-counselling" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Career counselling</Link>
            <Link href="/courses" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Courses</Link>
            <Link href="/blog" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Blog</Link>
            <Link href="/about" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>About</Link>
            <Link href="/contact" className="navlink" style={{ color: "#B9D6CE", textDecoration: "none", alignSelf: "flex-start" }}>Contact &amp; FAQ</Link>
          </div>
        </div>
        <div style={{ flex: "1 1 260px" }}>
          <p style={{ margin: "0 0 16px", fontWeight: 700, color: "#FFFFFF" }}>Reach us</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, fontSize: 15, lineHeight: 1.6 }}>
            <span>
              <span style={{ display: "block", marginBottom: 4, fontSize: 12, fontWeight: 700, letterSpacing: 0.4, color: "#FFFFFF" }}>Address</span>
              Delhi, India
            </span>
            <span>
              <span style={{ display: "block", marginBottom: 4, fontSize: 12, fontWeight: 700, letterSpacing: 0.4, color: "#FFFFFF" }}>Phone</span>
              +91 92112 03953
            </span>
            <span>
              <span style={{ display: "block", marginBottom: 4, fontSize: 12, fontWeight: 700, letterSpacing: 0.4, color: "#FFFFFF" }}>Email</span>
              aatryeconsulting@gmail.com
            </span>
            <span>
              <span style={{ display: "block", marginBottom: 4, fontSize: 12, fontWeight: 700, letterSpacing: 0.4, color: "#FFFFFF" }}>Hours</span>
              Mon–Sat 9 AM–7 PM<br />Sun 10 AM–2 PM
            </span>
          </div>
        </div>
      </div>
      <div className="foot-pad" style={{ maxWidth: 1240, margin: "0 auto", padding: "22px 108px 28px 24px", borderTop: "1px solid #1D4A45", display: "flex", flexWrap: "wrap", gap: "14px 28px", justifyContent: "space-between", alignItems: "center", fontSize: 13, color: "#86A9A0" }}>
        <span style={{ flex: "1 1 240px", lineHeight: 1.55 }}>© 2026 Aatrye Consultancy · aatryecounselling.in</span>
        <span style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
          <Link href="/privacy-policy" style={{ color: "#86A9A0", textDecoration: "none" }}>Privacy policy</Link>
          <Link href="/terms-of-service" style={{ color: "#86A9A0", textDecoration: "none" }}>Terms</Link>
          <Link href="/payment-terms" style={{ color: "#86A9A0", textDecoration: "none" }}>Payment terms</Link>
        </span>
      </div>
    </footer>
  );
}
