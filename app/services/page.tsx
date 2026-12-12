import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return (
    <PageShell>
      <ServicesPage />
    </PageShell>
  );
}
