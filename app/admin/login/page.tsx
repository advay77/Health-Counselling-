"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { supabaseBrowser } from "@/lib/supabase/browser";

const ERRORS: Record<string, string> = {
  "not-staff": "This account does not have access to the admin panel. Ask an admin to add you.",
  "link-invalid": "That link has expired or was already used. Ask an admin for a new one.",
};

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(ERRORS[params.get("error") ?? ""] ?? "");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setError("Email or password is incorrect.");
    router.replace("/admin/");
    router.refresh();
  }

  async function forgot() {
    if (!email.trim()) return setError("Enter your email first, then choose “Forgot password”.");
    setBusy(true);
    setError("");
    await supabaseBrowser().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/auth/confirm/?next=/admin/set-password/`,
    });
    setBusy(false);
    // Same message whether or not the email exists, so the form does not reveal who has an account.
    setInfo("If that email has an account, a reset link is on its way.");
  }

  return (
    <form className="box" onSubmit={signIn}>
      <h1 style={{ margin: 0 }}>Aatrye admin</h1>
      {error ? <p className="note" role="alert" style={{ margin: 0 }}>{error}</p> : null}
      {info ? <p className="ok" style={{ margin: 0 }}>{info}</p> : null}
      <label>Email<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button type="submit" disabled={busy}>{busy ? "Please wait…" : "Sign in"}</button>
      <button type="button" className="secondary" onClick={forgot} disabled={busy}>Forgot password</button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="adm-auth">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
