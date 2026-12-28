# Admin panel and database

The site now has a server side: an admin panel at `/admin` and an enquiry API at `/api/enquiries`.
Public pages are still prerendered as static HTML.

## What runs where

| Piece | Where |
| --- | --- |
| Database (Postgres) | Supabase project `aatrye-db`, Mumbai (ap-south-1), created through the Vercel Marketplace and connected to the Vercel project `health-counselling` |
| Admin sign-in | Supabase Auth (email + password). Who is staff, and their role, lives in the `staff` table |
| Schema and migrations | `db/schema.ts`, `db/migrations/` (Drizzle ORM) |
| Admin pages | `app/admin/` |
| Enquiry API | `app/api/enquiries/route.ts` |
| n8n hand-off | `lib/outbox.ts` (events are saved first, then sent, and retried if n8n is down) |

## Tables

`staff`, `packages`, `enquiries`, `blog_posts`, `availability_slots`, `bookings`, `payments`, `faqs`, `testimonials`, `outbox`, `audit_log`.

Row Level Security is on for every table with no policies, so the public Supabase key cannot read or
write anything directly. The app connects with the database password, which RLS does not limit.
Any new table needs `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` in its migration too.

## Roles

- **admin**: everything, including the blog, packages and prices, staff, payments, FAQs, testimonials, automation.
- **counsellor**: overview, the enquiries and bookings assigned to them, and their own availability.

Every page and server action checks the role on the server.

## Blog

Admins write posts at **Admin → Blog**: title, state, a short summary for Google, and the text in
Markdown (`## Heading`, `- list`, `**bold**`, tables). **Preview** shows the post as it will look.
**Publish** puts it on `/blog/<address>/` and in the sitemap straight away; **Take off website** hides it
again. The Blog page also lists the states that have no published post yet. HTML typed into a post is
not run on the site.

## Local setup

```bash
vercel link --project health-counselling   # once
vercel env pull .env.local                 # database and Supabase keys
npm install
npm run dev
```

## Database commands

```bash
npm run db:generate   # after editing db/schema.ts: writes a new migration
npm run db:migrate    # applies migrations to the database
npm run db:seed       # adds the starting packages (never overwrites edited prices)
```

## Adding the first admin

```bash
npm run staff:invite -- name@example.com "Full Name" admin
```

It prints a one-time link. Open it, set a password, and you are in. After that, add everyone else from
**Admin → Staff & counsellors**, which also makes the link to send them. A link works once and expires;
make a new one from the same page if needed.

## Settings still to do

1. **Supabase → Authentication → URL Configuration**: set Site URL to `https://www.aatryecounselling.in`
   and add `https://www.aatryecounselling.in/**` and `http://localhost:3000/**` to Redirect URLs.
   Without this, the "Forgot password" email will not come back to the site. Invite links from the
   admin panel work either way.
2. **n8n**: when the workflow is ready, add `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET` in Vercel →
   Project → Settings → Environment Variables. Each request is signed: n8n should check the
   `X-Aatrye-Signature` header (`sha256=` + HMAC-SHA256 of the raw body with the secret) and use
   `X-Aatrye-Event-Id` to ignore repeats.
3. Later phases: the career counselling page and form (post to `/api/enquiries` with
   `vertical: "career"`), Razorpay (fills `payments`, confirms `bookings`), Google Meet links and
   reminders.

## Production safeguards

| What | Where |
| --- | --- |
| Security headers (CSP, HSTS, no framing, no sniffing) | `next.config.ts` |
| Rate limit on the enquiry API: 5 per 10 minutes and 20 per day per connection, stored in Postgres so every server shares the count | `lib/rate-limit.ts`, table `rate_limits` |
| Enquiry size limit (20 KB) and field limits | `app/api/enquiries/route.ts` |
| Session cookies: `SameSite=Lax`, `Secure` in production | `lib/supabase/*`, `middleware.ts` |
| Database: parameterised queries only (Drizzle), connection and idle timeouts | `db/index.ts` |
| n8n calls: 8 s timeout; when n8n fails, the run stops and the rest wait for the next retry | `lib/outbox.ts` |
| Blog reads cached on the server and cleared when a post is saved | `lib/blog.ts` |
| JSON logs (search Vercel logs for `"event":"enquiry_created"`, `rate_limited`, `outbox_send_failed`) | `lib/log.ts` |
| Request tracing (OpenTelemetry) for Vercel Observability, including p95 latency per route | `instrumentation.ts` |

## Checks

```bash
npm test                      # unit tests
npm run test:smoke            # checks the live site: pages, headers, admin protection, API, p95 timing
npm run test:smoke -- http://localhost:3000
```

Run `npm run test:smoke` after every deploy. If it fails, use **Instant Rollback** in Vercel
(Deployments → the previous one → Promote) to go back in seconds.

## Backups

The free Supabase plan does not keep downloadable backups. Either move to Supabase Pro (daily backups,
7 days kept), or run this regularly and keep the folder somewhere private (it has students' data):

```bash
npm run db:backup             # writes backups/<date>/<table>.json
```
