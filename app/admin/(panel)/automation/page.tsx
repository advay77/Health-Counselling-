import { desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { outbox } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { istDateTime, label } from "@/lib/format";
import { deliverDue, requeueFailed } from "@/lib/outbox";

async function sendNow() {
  "use server";
  await requireStaff(["admin"]);
  await requeueFailed();
  await deliverDue(50);
  revalidatePath("/admin/automation/");
}

export default async function AutomationPage() {
  await requireStaff(["admin"]);
  const rows = await db.select().from(outbox).orderBy(desc(outbox.createdAt)).limit(100);
  const configured = Boolean(process.env.N8N_WEBHOOK_URL && process.env.N8N_WEBHOOK_SECRET);
  return (
    <>
      <h1>Automation (n8n)</h1>
      {configured ? null : (
        <p className="note">n8n is not connected yet. Events are saved here and will be sent once N8N_WEBHOOK_URL and N8N_WEBHOOK_SECRET are set in Vercel.</p>
      )}
      <form action={sendNow} style={{ marginBottom: 16 }}><button type="submit">Send pending and retry failed now</button></form>
      {rows.length === 0 ? (
        <div className="empty"><strong>No events yet.</strong><span>Each new enquiry adds an event here for n8n.</span></div>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Created</th><th>Event</th><th>Status</th><th>Attempts</th><th>Last error</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{istDateTime(r.createdAt)}</td>
                  <td>{r.event}</td>
                  <td><span className={r.status === "sent" ? "pill" : r.status === "failed" ? "pill warn" : "pill off"}>{label(r.status)}</span></td>
                  <td>{r.attempts}</td>
                  <td className="muted">{r.lastError ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
