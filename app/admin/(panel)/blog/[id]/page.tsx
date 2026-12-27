import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { requireStaff } from "@/lib/auth";
import { indianStates } from "@/lib/data";
import { deleteBlogPost } from "../actions";
import { BlogEditor } from "../BlogEditor";

export default async function EditPostPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireStaff(["admin"]);
  const { id } = await params;
  const { saved } = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id)).limit(1);
  if (!post) notFound();
  return (
    <>
      <p><Link href="/admin/blog/">← Blog</Link></p>
      <h1>{post.title}</h1>
      {saved ? (
        <p className="ok">
          Saved{saved === "published" ? <> and live at <a href={`/blog/${post.slug}/`} target="_blank">/blog/{post.slug}/</a></> : " as a draft (not on the website)"}.
        </p>
      ) : null}
      <BlogEditor key={post.updatedAt.toISOString()} post={post} states={indianStates} />
      <form action={deleteBlogPost} style={{ marginTop: 16 }}>
        <input type="hidden" name="id" value={post.id} />
        <button type="submit" className="danger">Delete post</button>
      </form>
    </>
  );
}
