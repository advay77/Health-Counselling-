"use client";

import { useActionState, useRef, useState } from "react";
import { BlogBody } from "@/components/BlogBody";
import type { BlogPost } from "@/db/schema";
import { saveBlogPost, type SaveState } from "./actions";

const HELP = `## Heading       → section heading
### Smaller heading
**bold**  *italic*
- point one
1. step one
[link text](https://...)
| Column | Column |
| --- | --- |
| cell | cell |`;

export function BlogEditor({ post, states }: { post?: BlogPost; states: string[] }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveBlogPost, {});
  const intent = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(post?.title ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  const published = post?.status === "published";
  const submitAs = (v: string) => () => {
    if (intent.current) intent.current.value = v;
  };

  return (
    <form action={action} className="form">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <input type="hidden" name="intent" ref={intent} defaultValue="draft" />
      {state.error ? <p className="note full" role="alert">{state.error}</p> : null}
      <label className="full">Title<input name="title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="NEET UG counselling in Uttar Pradesh 2027: complete guide" /></label>
      <label>State
        <select name="state" defaultValue={post?.state ?? ""}>
          <option value="">Not about one state</option>
          {states.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <label>Type
        <select name="vertical" defaultValue={post?.vertical ?? "medical"}>
          <option value="medical">Medical (NEET)</option>
          <option value="career">Career</option>
        </select>
      </label>
      <label>Web address (optional)<input name="slug" defaultValue={post?.slug ?? ""} placeholder="made from the title if left empty" /></label>
      <label className="full">Short summary (shown in Google and on the blog list, about 155 characters)<textarea name="excerpt" maxLength={300} defaultValue={post?.excerpt ?? ""} style={{ minHeight: 60 }} /></label>
      <label className="full">Cover image link (optional, https://)<input name="coverImageUrl" type="url" defaultValue={post?.coverImageUrl ?? ""} /></label>

      <div className="full row" style={{ justifyContent: "space-between" }}>
        <span className="row">
          <button type="button" className={tab === "write" ? "" : "secondary"} onClick={() => setTab("write")}>Write</button>
          <button type="button" className={tab === "preview" ? "" : "secondary"} onClick={() => setTab("preview")}>Preview</button>
        </span>
        <span className="muted">{words} words · about {Math.max(0, Math.round((words / 500) * 10) / 10)} page{words > 500 ? "s" : ""}</span>
      </div>
      <div className="full" style={{ display: tab === "write" ? "grid" : "none", gridTemplateColumns: "1fr minmax(200px, 260px)", gap: 12 }}>
        <textarea name="body" value={body} onChange={(e) => setBody(e.target.value)} style={{ minHeight: 460, fontFamily: "ui-monospace, monospace", fontSize: 14 }} placeholder="Write the post here…" />
        <pre className="muted" style={{ margin: 0, fontSize: 12, whiteSpace: "pre-wrap", background: "#F6F8F7", borderRadius: 10, padding: 10 }}>{HELP}</pre>
      </div>
      {tab === "preview" ? (
        <div className="full" style={{ border: "1px solid #E3EEEA", borderRadius: 12, padding: "8px 20px", background: "#FBF8F3" }}>
          <h1 style={{ fontSize: 30 }}>{title || "Untitled"}</h1>
          <BlogBody markdown={body} />
        </div>
      ) : null}

      <div className="full row">
        <button type="submit" className="secondary" disabled={pending} onClick={submitAs(published ? "draft" : "draft")}>{published ? "Save changes" : "Save draft"}</button>
        {published ? (
          <button type="submit" className="secondary" disabled={pending} onClick={submitAs("unpublish")}>Take off website</button>
        ) : (
          <button type="submit" disabled={pending} onClick={submitAs("publish")}>Publish</button>
        )}
        {pending ? <span className="muted">Saving…</span> : null}
      </div>
    </form>
  );
}
