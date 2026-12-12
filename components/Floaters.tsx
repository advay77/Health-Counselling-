import Link from "next/link";
import { ChatIcon } from "./Icons";

export function Floaters() {
  return (
    <>
      <a href="https://wa.me/919211203953" aria-label="Chat on WhatsApp" className="pulse fab" style={{ position: "fixed", right: 20, bottom: 24, width: 60, height: 60, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
        <ChatIcon />
      </a>
      <div className="mob-only" style={{ position: "fixed", left: 12, right: 12, bottom: 12, zIndex: 55, background: "#0B2E2C", borderRadius: 20, padding: 8, display: "flex", gap: 8, boxShadow: "0 16px 40px -12px rgba(11,46,44,.6)" }}>
        <a href="tel:+919211203953" style={{ flex: 1, textAlign: "center", color: "#FFFFFF", textDecoration: "none", fontWeight: 700, padding: 13, borderRadius: 14, border: "1px solid #2E6B63" }}>Call</a>
        <Link href="/contact" className="shine" style={{ flex: 2, textAlign: "center", background: "#FF6B4A", color: "#1F0C06", textDecoration: "none", fontWeight: 700, padding: 13, borderRadius: 14 }}>Book free call</Link>
      </div>
    </>
  );
}
