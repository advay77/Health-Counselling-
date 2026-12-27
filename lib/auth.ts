import "server-only";
import { and, eq, isNull, sql } from "drizzle-orm";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/db";
import { staff, type Staff } from "@/db/schema";
import { supabaseServer } from "@/lib/supabase/server";

type Role = Staff["role"];

/** The signed-in Supabase user's active staff record, or null. Cached for one request. */
export const currentStaff = cache(async (): Promise<Staff | null> => {
  const supabase = await supabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [byId] = await db.select().from(staff).where(eq(staff.authUserId, user.id)).limit(1);
  if (byId) return byId.active ? byId : null;

  // First sign-in of someone added by email before they had a login: link the two.
  if (!user.email) return null;
  const [linked] = await db
    .update(staff)
    .set({ authUserId: user.id })
    .where(and(isNull(staff.authUserId), sql`lower(${staff.email}) = lower(${user.email})`))
    .returning();
  return linked?.active ? linked : null;
});

/** Use at the top of every admin page and server action. Redirects anyone not allowed. */
export async function requireStaff(roles: Role[] = ["admin", "counsellor"]): Promise<Staff> {
  const me = await currentStaff();
  if (!me) redirect("/admin/login/?error=not-staff");
  if (!roles.includes(me.role)) redirect("/admin/?error=forbidden");
  return me;
}

export const isAdmin = (s: Staff) => s.role === "admin";
