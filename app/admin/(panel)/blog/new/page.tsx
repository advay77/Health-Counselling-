import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { indianStates } from "@/lib/data";
import { BlogEditor } from "../BlogEditor";

export default async function NewPostPage() {
  await requireStaff(["admin"]);
  return (
    <>
      <p><Link href="/admin/blog/">← Blog</Link></p>
      <h1>New post</h1>
      <BlogEditor states={indianStates} />
    </>
  );
}
