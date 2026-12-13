import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { PageShell } from "@/components/PageShell";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy/" } };

export default function Page() {
  return (
    <PageShell>
      <LegalDocument doc={privacyPolicy} />
    </PageShell>
  );
}
