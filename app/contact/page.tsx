import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "Contact & FAQ" };

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
