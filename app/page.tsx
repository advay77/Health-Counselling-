import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: { absolute: "Aatrye Counselling | NEET UG & PG Admission Guidance in Delhi" },
  description: "NEET UG and PG counselling from Delhi. Plan MCC, state quota, deemed, management and NRI seats from result day to reporting.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <PageShell>
      <HomePage />
    </PageShell>
  );
}
