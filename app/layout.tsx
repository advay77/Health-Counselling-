import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import { socialLinks } from "@/lib/data";

const siteUrl = "https://www.aatryecounselling.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aatrye Counselling | NEET UG & PG Admission Guidance",
    template: "%s · Aatrye Counselling",
  },
  description:
    "NEET UG and PG counselling from Delhi. MCC, state quota, deemed, management and NRI seats, from result day to reporting day.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Aatrye Counselling",
    title: "Aatrye Counselling | NEET UG & PG Admission Guidance",
    description:
      "NEET UG and PG counselling from Delhi. MCC, state quota, deemed, management and NRI seats, from result day to reporting day.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Aatrye Consulting",
  url: siteUrl,
  email: "aatryeconsulting@gmail.com",
  telephone: "+91-92112-03953",
  image: `${siteUrl}/logo.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressCountry: "IN",
  },
  areaServed: "IN",
  sameAs: Object.values(socialLinks),
  description:
    "Medical admission counselling for NEET UG and PG, including state quota, all-India quota, deemed, management and NRI seats.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
