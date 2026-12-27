import "server-only";
import { supabaseAdmin } from "@/lib/supabase/server";

/**
 * Makes a one-time sign-in link for a staff member, without sending any email: the admin copies it
 * and sends it over WhatsApp or email. New people get an invite link; people who already have a
 * login get a password-reset link. Either way the link opens the "set your password" page.
 */
export async function makeAccessLink(email: string, siteUrl: string) {
  const admin = supabaseAdmin().auth.admin;
  let type: "invite" | "recovery" = "invite";
  let res = await admin.generateLink({ type: "invite", email });
  if (res.error && /already|registered|exists/i.test(res.error.message)) {
    type = "recovery";
    res = await admin.generateLink({ type: "recovery", email });
  }
  if (res.error || !res.data.properties?.hashed_token) throw new Error(res.error?.message ?? "Could not create the link.");
  const params = new URLSearchParams({ token_hash: res.data.properties.hashed_token, type, next: "/admin/set-password/" });
  return { authUserId: res.data.user.id, link: `${siteUrl.replace(/\/$/, "")}/admin/auth/confirm/?${params}` };
}
