# PrimeEntry Consult website

Premium, responsive, accessible marketing site for **PrimeEntry Consult**, an independent (non-attorney) immigration
documentation, professional writing, financial modeling and business plan consultancy.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · React Router · Netlify Functions (Node/TypeScript) · free Netlify hosting.
No paid APIs or database are required.

---

## 1. Quick start

```bash
npm install
npm run dev          # http://localhost:5173  (site only; forms need the function, see §4)
npm run typecheck    # TypeScript
npm test             # 19 unit tests (validation + serverless function)
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build locally
```

Node 20+ recommended.

To run the forms locally with the function: `npm i -g netlify-cli`, copy `.env.example` to `.env`, then `netlify dev`.

## 2. Deploy to Netlify (free plan)

1. Push this folder to GitHub.
2. Netlify → *Add new site → Import from Git*. Build settings come from `netlify.toml` (`npm run build`, publish `dist`).
3. Add the environment variables in §3 (Site configuration → Environment variables).
4. Deploy. Netlify supplies `URL`, which the build uses for canonical links, Open Graph tags and `sitemap.xml`.
   After you attach a custom domain, set `VITE_SITE_URL=https://yourdomain.com` and redeploy.

## 3. Configuration

| Variable | Where | Purpose |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | **Server only** | Sends form submissions as email |
| `MAIL_TO` | **Server only** | Inbox that receives requests (`sulaimonhamzat16@gmail.com`) |
| `ALLOWED_ORIGINS` | Server only, optional | Comma-separated allowed origins for the form endpoint |
| `VITE_SITE_URL` | Public | Canonical domain |
| `VITE_BOOKING_URL` | Public, optional | A free Calendly / Cal.com page; adds a "pick a slot" link on the booking form |
| `VITE_CONTACT_EMAIL`, `VITE_WHATSAPP_NUMBER`, `VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`, `VITE_THREADS_URL`, `VITE_UPWORK_URL` | Public | Override contact links without code changes (defaults live in `src/data/site.ts`) |

**Never put secrets in a `VITE_` variable. Those are shipped to the browser.**

### Free email delivery with Gmail
1. Turn on 2-Step Verification for the sending Gmail account.
2. Google Account → Security → *App passwords* → create one.
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=<that gmail>`, `SMTP_PASS=<app password>`, `MAIL_TO=sulaimonhamzat16@gmail.com`.

## 4. How the forms behave (important)

- Forms POST to `/.netlify/functions/submit-form` (`netlify/functions/submit-form.ts`).
- The visitor sees "request sent" **only after the mail provider accepted the message**. If email is not configured or fails, the visitor sees an honest error ("Nothing has been recorded") plus alternative contact options. A booking is never presented as confirmed; the success text says it is a *request*.
- Protections: shared client/server validation, honeypot field, minimum-fill-time, per-IP rate limit, request-size limit, origin check, header-injection-safe email construction, and rejection of obviously sensitive data (SSN-like numbers, passport numbers, A-numbers, USCIS receipt numbers, Luhn-valid card numbers, IBAN/routing/CVV words).
- Nothing is stored in a database and message contents are never logged.
- Optional upgrade: add Cloudflare Turnstile (free) if spam appears. Not included, so nothing untested is claimed.

## 5. Work samples (redacted previews)

131 samples are published (EB-2 NIW 84, EB-1A 20, RFE supporting documents 10, E-2 6, O-1A 5, L-1A 3, Financial Projections 2, H-1B 1), filterable by category and document type. Every one is an **image-only, redacted, watermarked excerpt** of up to three pages. No PDF is shipped or downloadable.

- Redaction is applied to the PDF text *before* rendering, then a diagonal watermark and footer band are baked into the pixels. Names, employers, institutions, cities, emails, phone numbers, addresses, receipt numbers, A-numbers, web addresses, logos and photos are removed. Scripts are in `tools/redaction/`.
- Verification performed: every rendered page was OCR-scanned and checked against the terms that were redacted in all documents; the two leaks found (a city and an employer) were fixed and re-checked; random pages were reviewed by eye.
- The redaction is automated, so a quick skim of the gallery is still worthwhile. Over-redaction (an ordinary word blacked out) is more likely than a miss.
- Honest limit: a determined visitor can still screenshot a low-resolution, watermarked image. Right-click, drag, selection and print are discouraged in the viewer, but the real protection is that the images are redacted, partial and watermarked.
- Left out on purpose: the 165-page complete E-2 application and the two "Final Submission" compilations (filed packages full of forms and scans; their petition letters are included separately), a marriage-petition letter (private family matter, not a PrimeEntry service), and an internal "assessment feedback" memo (not a client deliverable).
- O-1B and TN have no samples, so they do not appear in the gallery. Their service pages are unchanged.

## 6. Content notes

| Item | Status |
|---|---|
| **Testimonials** | 43 published: 9 reviews from Fiverr (each with its original screenshot) and 34 written testimonials supplied by clients with permission. Edit `src/data/testimonials.ts`. |
| **Case studies** | 4 anonymized case studies in `src/data/successStories.ts`, written only from facts visible in the supplied documents. They state the work performed and deliverables. An outcome appears only where a document supports it, and no case study claims a government decision. To add an approval to a story, edit its `outcomeLabel` and `outcome` once the client confirms it. |
| **Approval notices** | 7 notices in `public/notices/`, with names, addresses, receipt numbers, barcodes, attorney and petitioner details and the green-card surname covered. They are shown as portfolio evidence, not tied to specific case studies, except that the L-1A story cites the April 30, 2025 approval stated in its own letter. |
| **Blog** | Six published articles with general writing guidance only (no regulations, fees, deadlines or statistics). |
| **Legal pages** | Privacy Policy, Terms and Legal Disclaimer are written to match how the site actually behaves. Update them if you add analytics, cookies or new processors. |
| **Statistics** | Shown as supplied, labeled "reported", with the "historical outcomes do not guarantee future approvals" warning. |
| **No invented facts** | No office address, years in business, staff names, awards or licenses appear. Add them in `src/data/site.ts` only when true. |
| **Photography** | No stock photos are bundled. Add licensed imagery if desired. |

## 7. SEO

Unique titles/descriptions per page (the six blog articles are included in the sitemap) (`src/data/routesMeta.ts`), semantic HTML, canonical URLs, Open Graph/Twitter tags, JSON-LD (organization, service, FAQ; **no** ratings or review schema), `sitemap.xml` and `robots.txt` generated at build, and a pre-generated HTML file per route so link previews and crawlers see page-specific metadata even without running JavaScript. Page *content* is still rendered client-side by React; Google handles this well, but some social crawlers only read the head tags. Unknown URLs return a real HTTP 404.

## 8. Accessibility

Skip link, landmarks, one `<h1>` per page with ordered headings, visible focus rings, keyboard-operable menus/accordions/dialogs with focus trapping and focus return, labeled form fields with an error summary (`role="alert"`) and `aria-invalid`/`aria-describedby`, reduced-motion support, and WCAG AA contrast (`gold-700` is used for gold text on white). An automated axe-core run (WCAG 2.0/2.1 A/AA + best practices) reported zero violations on 16 representative routes at desktop and mobile widths. Automated tools find only a subset of issues; a manual screen-reader pass is still recommended.

## 9. Project structure

```
src/
  components/ ui/ layout/ home/ sections/ samples/ forms/
  layouts/  pages/  data/  hooks/  lib/  styles/  types/  assets/
public/     images/ samples/ testimonials/
netlify/functions/submit-form.ts
tools/redaction/   (scripts used to create the sample previews)
tests/      validation + function tests
```
Content lives in `src/data/*` (services, FAQs, process, stats, posts, legal text, contact info), separate from presentation components.

## 10. Verified vs. not verified

**Verified in this build:** TypeScript (app and function) compiles with no errors; 19 unit tests pass; the production build succeeds; all routes at 1440px and 390px had no console errors, no horizontal overflow and exactly one `<h1>`; gallery filtering, paging, viewers, testimonials, case studies, notices, forms (including honest failure states) and the mobile menu were tested in Chromium; axe-core reported zero violations on the pages checked.

**Not verified:** real email delivery (needs your SMTP credentials), an actual Netlify deploy, Safari/Firefox/real phones, and a screen-reader pass.
