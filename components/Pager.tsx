import Link from "next/link";

/** Reads ?page= safely: a positive whole number, 1 by default. */
export function pageFrom(value: string | undefined) {
  const n = Number.parseInt(value ?? "1", 10);
  return Number.isFinite(n) && n > 0 && n < 10_000 ? n : 1;
}

/**
 * Previous/next links that keep the current filters. Pages fetch one row more than they show to
 * know whether a next page exists, so no slow count query is needed.
 */
export function Pager({ path, params, page, hasNext, className }: { path: string; params: Record<string, string | undefined>; page: number; hasNext: boolean; className?: string }) {
  if (page === 1 && !hasNext) return null;
  const href = (p: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v && k !== "page") q.set(k, v);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `${path}?${s}` : path;
  };
  return (
    <nav aria-label="Pages" className={className ?? "pager"}>
      {page > 1 ? <Link href={href(page - 1)} rel="prev">← Newer</Link> : <span aria-hidden="true" />}
      <span>Page {page}</span>
      {hasNext ? <Link href={href(page + 1)} rel="next">Older →</Link> : <span aria-hidden="true" />}
    </nav>
  );
}
