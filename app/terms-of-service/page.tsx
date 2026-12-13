import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { PageShell } from "@/components/PageShell";
import { termsPolicy } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms-of-service/" } };

export default function Page() {
  return (
    <PageShell>
      <LegalDocument doc={termsPolicy} />
    </PageShell>
  );
}
