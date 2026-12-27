export const rupees = (paise: number) =>
  `₹${(paise / 100).toLocaleString("en-IN", { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const istDateTime = (d: Date | string) =>
  new Date(d).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** "Career Counselling" style label from an enum value such as "pending_payment". */
export const label = (v: string) => v.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

/** Human-friendly reference such as CC-261227-K7Q2M. Uniqueness is enforced by the database. */
export function makeReference(prefix: string) {
  const d = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(2, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(5));
  return `${prefix}-${d}-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export const phoneKey = (phone: string) => phone.replace(/\D/g, "").slice(-10);
