import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: {
    default: "Aatrye Counselling",
    template: "%s · Aatrye Counselling",
  },
  description:
    "NEET UG and PG counselling from Delhi. State quota, all-India quota, NRI and management seats, from result day to reporting day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
