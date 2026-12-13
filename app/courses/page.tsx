import type { Metadata } from "next";
import { CoursesPage } from "@/components/CoursesPage";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "MBBS, BDS and NEET PG Courses",
  description: "Counselling guidance for MBBS, BDS, AYUSH, MD, MS, DNB and MDS after NEET UG, NEET PG and NEET MDS.",
  alternates: { canonical: "/courses/" },
};

export default function Page() {
  return (
    <PageShell>
      <CoursesPage />
    </PageShell>
  );
}
