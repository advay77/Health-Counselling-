import Link from "next/link";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { indianStates } from "@/lib/data";
import { istDateTime, label } from "@/lib/format";

export default async function BlogAdminPage() {
  await requireStaff(["admin"]);
  const posts = await db.select().from(blogPosts).orderBy(desc(blogPosts.updatedAt));
  const covered = new Set(posts.filter((p) => p.status === "published" && p.state).map((p) => p.state));
  const missing = indianStates.filter((s) => s !== "Outside India (NRI)" && !covered.has(s));

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <h1 style={{ margin: 0 }}>Blog</h1>
        <Link href="/admin/blog/new/" className="btn">Write a new post</Link>
      </div>
      {posts.length === 0 ? (
        <p className="muted">No posts yet.</p>
      ) : (
        <div className="scroll">
          <table>
            <thead><tr><th>Title</th><th>State</th><th>Type</th><th>Status</th><th>Last edited</th></tr></thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id}>
                  <td><Link href={`/admin/blog/${p.id}/`}>{p.title}</Link></td>
                  <td>{p.state ?? <span className="muted">—</span>}</td>
                  <td>{label(p.vertical)}</td>
                  <td>{p.status === "published" ? <a className="pill" href={`/blog/${p.slug}/`} target="_blank">Published ↗</a> : <span className="pill off">Draft</span>}</td>
                  <td>{istDateTime(p.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <h2>States without a published post ({missing.length})</h2>
      <p className="muted">{missing.join(" · ") || "Every state has a post."}</p>
    </>
  );
}
