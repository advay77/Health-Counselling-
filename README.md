# Aatrye Counselling website

Marketing site for Aatrye Consulting, a NEET UG and PG medical admission counselling service based in Delhi.

Live: https://www.aatryecounselling.in

## Stack

- Next.js 15 (App Router) with React 19 and TypeScript
- Built as a static export (`output: "export"`) and served by Vercel from `out/`
- No backend and no database. The contact form talks to two hosted services directly from the browser.

## Pages

| Route | Source |
| --- | --- |
| `/` | `components/HomePage.tsx` |
| `/services` | `components/ServicesPage.tsx` |
| `/courses` | `components/CoursesPage.tsx` |
| `/about` | `components/AboutPage.tsx` |
| `/contact` | `components/ContactPage.tsx` (enquiry form and NEET UG FAQs) |
| `/privacy-policy`, `/terms-of-service`, `/payment-terms` | `components/LegalDocument.tsx` with text in `lib/legal.ts` |

Site content lives in `lib/`: packages, services, quotas and courses in `data.ts`, FAQs in `faqs.ts`, the document checklist in `documents.ts`, and the legal text in `legal.ts`.

## Enquiry form

Each enquiry from `/contact` is:

1. emailed to aatryeconsulting@gmail.com through Web3Forms (the access key in `ContactPage.tsx` is public by design), and
2. added as a row in the leads Google Sheet through a Google Apps Script web app. Setup steps are in `integrations/README.md`.

The visitor also gets a WhatsApp link prefilled with their details.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

There are no environment variables.

## Deploy

Vercel builds with `npm run build` and serves `out/` (see `vercel.json`, which also holds the redirects for old `.html` URLs).
