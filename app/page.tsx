import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "Home" };

export default function Page() {
  return (
    <PageShell>
      <HomePage />
    </PageShell>
  );
}
