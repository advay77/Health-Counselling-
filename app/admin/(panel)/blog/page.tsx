import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Pager, pageFrom } from "@/components/Pager";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { indianStates } from "@/lib/data";
import { istDateTime, label } from "@/lib/format";

const PER_PAGE = 50;

export default async function BlogAdminPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requireStaff(["admin"]);
  const sp = await searchParams;
  const page = pageFrom(sp.page);
  const [fetched, publishedStates] = await Promise.all([
    db
      .select({ id: blogPosts.id, title: blogPosts.title, slug: blogPosts.slug, state: blogPosts.state, vertical: blogPosts.vertical, status: blogPosts.status, updatedAt: blogPosts.updatedAt })
      .from(blogPosts)
      .orderBy(desc(blogPosts.updatedAt))
      .limit(PER_PAGE + 1)
      .offset((page - 1) * PER_PAGE),
    db.selectDistinct({ state: blogPosts.state }).from(blogPosts).where(eq(blogPosts.status, "published")),
  ]);
  const posts = fetched.slice(0, PER_PAGE);
  const covered = new Set(publishedStates.map((r) => r.state));
  const missing = indianStates.filter((s) => s !== "Outside India (NRI)" && !covered.has(s));

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between", marginBottom: 12 }}>
        <h1 style={{ margin: 0 }}>Blog</h1>
        <Link href="/admin/blog/new/" className="btn">Write a new post</Link>
      </div>
      {posts.length === 0 ? (
        <div className="empty"><strong>No posts yet.</strong><span><Link href="/admin/blog/new/">Write the first post</Link>, for example a state guide.</span></div>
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
      <Pager path="/admin/blog/" params={sp} page={page} hasNext={fetched.length > PER_PAGE} />
      <h2>States without a published post ({missing.length})</h2>
      <p className="muted">{missing.join(" · ") || "Every state has a post."}</p>
    </>
  );
}
