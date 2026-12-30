import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { db } from "@/db";
import { packages, type vertical } from "@/db/schema";

export type PublicPackage = {
  slug: string;
  name: string;
  pricePaise: number;
  sessionMinutes: number | null;
  inclusions: string[];
  deliverables: string[];
  followUp: string | null;
};

/**
 * Packages for one service line, in the order set in the admin panel. Cached and cleared when a
 * package is saved (revalidateTag("packages")). Packages switched off with "Show on website" are
 * left out, unless SHOW_HIDDEN_PACKAGES=1 (local previews before the client approves them).
 */
export const packagesFor = unstable_cache(
  async (v: (typeof vertical.enumValues)[number]): Promise<PublicPackage[]> => {
    const showHidden = process.env.SHOW_HIDDEN_PACKAGES === "1";
    return db
      .select({
        slug: packages.slug,
        name: packages.name,
        pricePaise: packages.pricePaise,
        sessionMinutes: packages.sessionMinutes,
        inclusions: packages.inclusions,
        deliverables: packages.deliverables,
        followUp: packages.followUp,
      })
      .from(packages)
      .where(and(eq(packages.vertical, v), showHidden ? undefined : eq(packages.active, true)))
      .orderBy(asc(packages.sortOrder));
  },
  ["packages-for"],
  { tags: ["packages"], revalidate: 3600 },
);
