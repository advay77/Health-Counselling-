import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About Aatrye Consulting",
  description: "Aatrye Consulting guides NEET students and parents through medical admission counselling, from the first call to college reporting.",
  alternates: { canonical: "/about/" },
};

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
