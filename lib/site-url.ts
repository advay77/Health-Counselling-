import "server-only";
import { headers } from "next/headers";

/** The origin the admin is using right now (localhost in development, the live domain in production). */
export async function siteUrl() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "www.aatryecounselling.in";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
