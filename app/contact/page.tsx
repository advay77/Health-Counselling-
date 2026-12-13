import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact and NEET UG FAQs",
  description: "Call, WhatsApp or email Aatrye Consulting. NEET UG FAQs on quotas, eligibility, reporting and documents.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
