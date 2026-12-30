// Checks a deployed site end to end: pages, security headers, admin protection, the enquiry API's
// validation, and response times. Sends no real enquiry and needs no login.
//   npm run test:smoke                                  (production)
//   npm run test:smoke -- http://localhost:3000         (any other copy)
const base = (process.argv[2] ?? "https://www.aatryecounselling.in").replace(/\/$/, "");
let failures = 0;
const check = (ok: boolean, what: string, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${what}${detail ? `  (${detail})` : ""}`);
  if (!ok) failures++;
};
const get = (path: string, init?: RequestInit) => fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(20_000), ...init });

for (const path of ["/", "/services/", "/career-counselling/", "/courses/", "/blog/", "/blog/?page=2", "/blog/?page=abc", "/about/", "/contact/", "/privacy-policy/", "/terms-of-service/", "/payment-terms/", "/sitemap.xml", "/robots.txt"]) {
  const res = await get(path);
  check(res.status === 200, `GET ${path}`, String(res.status));
}

const home = await get("/");
for (const h of ["content-security-policy", "strict-transport-security", "x-content-type-options", "x-frame-options", "referrer-policy", "permissions-policy"]) {
  check(Boolean(home.headers.get(h)), `header ${h}`);
}
check(!home.headers.get("x-powered-by"), "no x-powered-by header");

const robots = await (await get("/robots.txt")).text();
check(robots.includes("Disallow: /admin/"), "robots.txt hides /admin/");

for (const path of ["/admin/", "/admin/enquiries/", "/admin/staff/", "/admin/blog/new/"]) {
  const res = await get(path);
  check(res.status === 307 && (res.headers.get("location") ?? "").includes("/admin/login/"), `${path} needs sign-in`, `${res.status} → ${res.headers.get("location")}`);
}
check((await get("/admin/login/")).status === 200, "login page loads");
const badLink = await get("/admin/auth/confirm/?token_hash=bad&type=invite");
check((badLink.headers.get("location") ?? "").includes("error=link-invalid"), "a fake invite link is refused");

const api = (body: string) => get("/api/enquiries/", { method: "POST", headers: { "content-type": "application/json" }, body });
// 429 also counts as refused: running the smoke test twice in 10 minutes trips the rate limit.
const refused = (status: number) => status === 400 || status === 429;
const empty = (await api("{}")).status;
check(refused(empty), "API rejects an empty enquiry", String(empty));
const malformed = (await api("not json")).status;
check(refused(malformed), "API rejects malformed JSON", String(malformed));
const big = (await api(JSON.stringify({ vertical: "medical", studentName: "x".repeat(30_000) }))).status;
check(big === 413, "API refuses oversized requests", String(big));
check((await get("/api/enquiries/")).status === 405, "API refuses GET");

// Response times for the home page and the blog: p50 and p95 of 20 requests each.
for (const path of ["/", "/blog/"]) {
  const times: number[] = [];
  for (let i = 0; i < 20; i++) {
    const t = performance.now();
    await (await get(path)).arrayBuffer();
    times.push(performance.now() - t);
  }
  times.sort((a, b) => a - b);
  const p = (q: number) => Math.round(times[Math.min(times.length - 1, Math.floor(q * times.length))]);
  check(p(0.95) < 2000, `${path} p95 under 2s`, `p50 ${p(0.5)} ms, p95 ${p(0.95)} ms`);
}

console.log(failures ? `\n${failures} check(s) failed on ${base}` : `\nAll checks passed on ${base}`);
process.exit(failures ? 1 : 0);
