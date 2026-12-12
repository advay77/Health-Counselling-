import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
