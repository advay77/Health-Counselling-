import { requireStaff } from "@/lib/auth";
import { Nav } from "./Nav";

export const dynamic = "force-dynamic";

const ALL = [
  { href: "/admin/", label: "Overview" },
  { href: "/admin/enquiries/", label: "Enquiries" },
  { href: "/admin/bookings/", label: "Bookings" },
  { href: "/admin/availability/", label: "Availability" },
];
const ADMIN_ONLY = [
  { href: "/admin/payments/", label: "Payments" },
  { href: "/admin/blog/", label: "Blog" },
  { href: "/admin/packages/", label: "Packages" },
  { href: "/admin/staff/", label: "Staff & counsellors" },
  { href: "/admin/faqs/", label: "FAQs" },
  { href: "/admin/testimonials/", label: "Testimonials" },
  { href: "/admin/automation/", label: "Automation" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const me = await requireStaff();
  const links = me.role === "admin" ? [...ALL, ...ADMIN_ONLY] : ALL;
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="brand">Aatrye admin</div>
        <Nav links={links} />
        <div className="me">
          {me.name}
          <br />
          {me.role === "admin" ? "Admin" : "Counsellor"}
          <form action="/admin/auth/signout/" method="post">
            <button type="submit" className="link">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
