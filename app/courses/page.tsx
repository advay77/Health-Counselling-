import type { Metadata } from "next";
import { CoursesPage } from "@/components/CoursesPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "Courses" };

export default function Page() {
  return (
    <PageShell>
      <CoursesPage />
    </PageShell>
  );
}
