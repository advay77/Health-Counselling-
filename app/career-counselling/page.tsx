import type { Metadata } from "next";
import { CareerLanding } from "@/components/career/CareerLanding";
import { faqs } from "@/components/career/content";
import { PageShell } from "@/components/PageShell";
import { packagesFor } from "@/lib/packages";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Online Career Counselling for Students in India",
  description:
    "Career guidance after 10th and 12th: stream selection, course and college choice, entrance exams and a personalized career roadmap. Online sessions with AATRYE.",
  alternates: { canonical: "/career-counselling/" },
  openGraph: {
    title: "Career Counselling · AATRYE",
    description: "Discover your strengths, explore career possibilities and build a personalized roadmap with AATRYE.",
  },
};

export default async function Page() {
  const packages = await packagesFor("career").catch(() => []);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Career Counselling",
      serviceType: "Online career counselling",
      areaServed: "IN",
      provider: { "@type": "Organization", name: "AATRYE Education Consultancy", url: "https://www.aatryecounselling.in/" },
      offers: packages.map((p) => ({ "@type": "Offer", name: p.name, price: (p.pricePaise / 100).toFixed(0), priceCurrency: "INR" })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CareerLanding packages={packages} />
    </PageShell>
  );
}
