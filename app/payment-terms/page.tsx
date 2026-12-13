import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { PageShell } from "@/components/PageShell";
import { continuationPolicy, paymentPolicy } from "@/lib/legal";

export const metadata: Metadata = { title: "Payment, Cancellation & Refund Policy", alternates: { canonical: "/payment-terms/" } };

export default function Page() {
  return (
    <PageShell>
      <LegalDocument doc={paymentPolicy} />
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 20px" }}>
        <hr style={{ border: 0, borderTop: "1px solid #E3EEEA" }} />
      </div>
      <LegalDocument doc={continuationPolicy} showBack={false} />
    </PageShell>
  );
}
