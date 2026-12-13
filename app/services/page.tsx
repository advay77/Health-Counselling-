import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = {
  title: "NEET Counselling Services",
  description: "NEET counselling for AIQ, state quota, deemed universities, management and NRI seats, including choice filling and reporting.",
  alternates: { canonical: "/services/" },
};

export default function Page() {
  return (
    <PageShell>
      <ServicesPage />
    </PageShell>
  );
}
