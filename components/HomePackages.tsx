import Link from "next/link";
import { display } from "@/lib/data";

export function HomePackages() {
  return (
    <section id="packages" style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(72px, 8vw, 120px) 20px" }}>
      <div className="reveal" style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ margin: 0, fontFamily: display, fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05, fontWeight: 800 }}>
          Counselling <span style={{ color: "#FF6B4A" }}>packages</span>
        </h2>
        <p style={{ margin: "14px auto 0", fontSize: 17, lineHeight: 1.6, color: "#40524F", maxWidth: 560 }}>
          Start with the Basic Data Package. Add one-on-one guidance only if you need it.
        </p>
      </div>
      <div className="pkg-showcase reveal">
        <img
          src="/packages-basic-data.webp"
          width={1400}
          height={1575}
          loading="lazy"
          alt="Basic Data Package, ₹4,999: a college list matched to your rank, category and home state, options across AIQ, State, Deemed, Management and NRI quotas, previous-year cutoff and closing-rank data, and fee and seat details. Optional add-ons: Personalized Counselling and Complete Counselling Support."
        />
        <img
          src="/packages-steps.webp"
          width={1400}
          height={1750}
          loading="lazy"
          alt="3 steps to your medical seat: 01 Basic Data Package, your first step into counselling. 02 Personalized Counselling, one-on-one guidance and your own plan. 03 Complete Counselling Support, complete assistance from start to finish."
        />
      </div>
      <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 36 }}>
        <Link href="/contact" className="btn shine" style={{ fontWeight: 700, background: "#FF6B4A", color: "#1F0C06", borderRadius: 999, padding: "15px 26px", textDecoration: "none" }}>
          Choose a package →
        </Link>
        <Link href="/services" style={{ fontWeight: 700, color: "#0B2E2C", border: "1.5px solid #0B2E2C", borderRadius: 999, padding: "13px 24px", textDecoration: "none" }}>
          See all packages
        </Link>
      </div>
    </section>
  );
}
