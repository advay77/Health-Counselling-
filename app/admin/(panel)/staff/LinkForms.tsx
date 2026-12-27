"use client";

import { useActionState } from "react";
import { addStaff, reissueLink, type LinkState } from "./actions";

function LinkResult({ state }: { state: LinkState }) {
  if (state.error) return <p className="note full" role="alert">{state.error}</p>;
  if (!state.link) return null;
  return (
    <div className="ok full">
      Send this link to <strong>{state.who}</strong> (WhatsApp or email). It works once and expires, after which you can make a new one.
      <br />
      <code>{state.link}</code>
      <br />
      <button type="button" className="secondary" style={{ marginTop: 8 }} onClick={() => navigator.clipboard.writeText(state.link!)}>Copy link</button>
    </div>
  );
}

export function AddStaffForm() {
  const [state, action, pending] = useActionState(addStaff, {});
  return (
    <form action={action} className="form">
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Role
        <select name="role" defaultValue="counsellor">
          <option value="counsellor">Counsellor</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <div className="full"><button type="submit" disabled={pending}>{pending ? "Adding…" : "Add and create sign-in link"}</button></div>
      <LinkResult state={state} />
    </form>
  );
}

export function ReissueLinkForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(reissueLink, {});
  return (
    <form action={action} className="form">
      <input type="hidden" name="id" value={id} />
      <div className="full"><button type="submit" className="secondary" disabled={pending}>New sign-in / password link</button></div>
      <LinkResult state={state} />
    </form>
  );
}
