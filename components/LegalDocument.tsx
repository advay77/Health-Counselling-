import Link from "next/link";
import { display } from "@/lib/data";
import { legalContact, type LegalDoc, type LegalBlock } from "@/lib/legal";

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "h3") {
    return <h3 style={{ margin: "22px 0 8px", fontSize: 17, fontWeight: 700, color: "#0B2E2C" }}>{block.text}</h3>;
  }
  if (block.type === "ul" || block.type === "ol") {
    const Tag = block.type === "ol" ? "ol" : "ul";
    return (
      <Tag style={{ margin: "8px 0 0", paddingLeft: 22, display: "grid", gap: 8, color: "#40524F" }}>
        {block.items.map((item) => (
          <li key={item} style={{ lineHeight: 1.65 }}>{item}</li>
        ))}
      </Tag>
    );
  }
  if (block.type === "note") {
    return (
      <p style={{ margin: "16px 0 0", padding: "14px 16px", background: "#FFF4F0", borderLeft: "3px solid #FF6B4A", borderRadius: 12, fontWeight: 650, lineHeight: 1.65, color: "#1F0C06" }}>
        {block.text}
      </p>
    );
  }
  if (block.type === "contact") {
    return (
      <div style={{ marginTop: 14, background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 18, padding: "18px 18px", display: "grid", gap: 8, fontSize: 15 }}>
        <strong style={{ fontFamily: display, fontSize: 18 }}>{legalContact.name}</strong>
        <span>Website: <a href={legalContact.website} style={{ color: "#0D9488" }}>{legalContact.website}</a></span>
        <span>Phone/WhatsApp: <a href={legalContact.phoneHref} style={{ color: "#0D9488" }}>{legalContact.phone}</a></span>
        <span>Email: <a href={`mailto:${legalContact.email}`} style={{ color: "#0D9488" }}>{legalContact.email}</a></span>
        <span>Business address: {legalContact.address}</span>
      </div>
    );
  }
  return <p style={{ margin: "12px 0 0", lineHeight: 1.75, color: "#40524F" }}>{block.type === "p" ? block.text : null}</p>;
}

export function LegalDocument({ doc, showBack = true }: { doc: LegalDoc; showBack?: boolean }) {
  return (
    <article style={{ maxWidth: 840, margin: "0 auto", padding: showBack ? "clamp(28px, 5vw, 72px) 20px 88px" : "28px 20px 88px" }}>
      {showBack ? (
        <Link href="/" className="navlink" style={{ color: "#0D9488", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
          ← Aatrye Counselling
        </Link>
      ) : null}
      <p className="rise" style={{ margin: "22px 0 0", fontWeight: 700, letterSpacing: 0.4, color: "#0D9488" }}>{legalContact.name}</p>
      <h1 className="rise d1" style={{ margin: "8px 0 0", fontFamily: display, fontSize: "clamp(34px, 5vw, 56px)", lineHeight: 1.05, fontWeight: 800, letterSpacing: -1 }}>
        {doc.title}
      </h1>
      <p className="rise d2" style={{ margin: "16px 0 0", color: "#40524F", lineHeight: 1.6 }}>
        Website: {legalContact.website}
        <br />
        Effective date: {doc.effective ?? legalContact.effective}
      </p>
      <nav style={{ marginTop: 28, background: "#FFFFFF", border: "1px solid #E3EEEA", borderRadius: 18, padding: "16px 18px" }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: 0.4, color: "#0D9488" }}>ON THIS PAGE</p>
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 8 }}>
          {doc.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} style={{ color: "#0B2E2C", textDecoration: "none", background: "#E6F4EF", borderRadius: 999, padding: "7px 12px", fontSize: 13, fontWeight: 650 }}>
              {section.title}
            </a>
          ))}
        </div>
      </nav>
      {doc.sections.map((section) => (
        <section key={section.id} id={section.id} style={{ marginTop: 36, scrollMarginTop: 24 }}>
          <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(22px, 2.4vw, 28px)", fontWeight: 750, letterSpacing: -0.4 }}>{section.title}</h2>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      ))}
      {doc.signoff ? (
        <p style={{ marginTop: 40, fontFamily: display, fontWeight: 750, fontSize: 18 }}>{doc.signoff}</p>
      ) : null}
    </article>
  );
}
