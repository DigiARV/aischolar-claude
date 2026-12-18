# stepUpwithAI

Marketing site for stepUpwithAI: the AI Master Class, three mini programs and a free bootcamp.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis.

## Run

```bash
npm install
cp .env.example .env.local   # optional; every value may stay blank
npm run dev                  # http://localhost:3000

# production build, checked the same way CI/Vercel does it
npm run lint && npm run typecheck && npm run build
npm start                    # http://localhost:3000
```

Node 20+ is required.

## Edit the content

All copy and data lives in `/content`. You rarely need to touch `src/`.

| File | What it holds |
|---|---|
| `content/site.ts` | Brand name, contact email, WhatsApp links, intro video URL, socials, nav, footer |
| `content/home.ts` | Every home-page section's headings and copy |
| `content/programs.ts` | Master Class + mini programs: prices, inclusions, curriculum, outcomes |
| `content/bootcamp.ts` | Free bootcamp: date (`startsAt`), agenda, thank-you copy |
| `content/sessions.ts` | Live sessions and guests |
| `content/founders.ts` | Founder profile, founder's note, mission and values |
| `content/faq.ts` | All FAQs (`home: true` = shown on the home page) |
| `content/quiz.ts` | The 4-question program quiz and its results |
| `content/tools.ts` | Tool logos in the moving shelf and the "With AI you can…" phrases |
| `content/builds.ts` | "What you'll build": one output per Master Class month |
| `content/testimonials.ts` | Real, consented testimonials only. Empty = section hidden |
| `content/guide.ts` | Free prompt guide (lead magnet): copy, prompts, PDF path |
| `content/legal.ts` | Privacy, terms and refund text (drafts; get them reviewed) |

`content/TODO.md` lists every placeholder still to fill before launch.

Useful switches:
- **Bootcamp countdown** only appears once `bootcamp.startsAt` has a real date (ISO, e.g. `"2027-01-18T11:00:00+05:30"`).
- **WhatsApp buttons** appear only when `site.whatsapp.*` has a link.
- **WhatsApp "Ask a question"**: set `site.whatsapp.chatNumber` (with country code). Empty = hidden.
- **Free guide PDF**: edit `content/guide.ts`, then rebuild the PDF with `node scripts/build-guide.mjs` (needs Playwright + Chromium; see the script header).
- **Intro video**: set `site.introVideoUrl` to a YouTube or Vimeo **embed** URL (e.g. `https://www.youtube.com/embed/VIDEO_ID`).
- **Founder photo**: put the image in `/public` and set `photo` in `content/founders.ts`.
- **Original price** (₹24,999 struck through) shows only while `showOriginalPrice: true`. Keep it only if that price was genuinely charged.

## Environment variables

See `.env.example`. Summary:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (default `https://www.stepupwithai.com`) |
| `LEAD_PROVIDER` | `sheets`, `brevo`, `webhook` or `none` |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Apps Script web-app URL (sheets) |
| `BREVO_API_KEY`, `BREVO_LIST_ID_BOOTCAMP/WAITLIST/CONTACT/GUIDE` | Brevo contact lists |
| `LEAD_WEBHOOK_URL` | Any JSON webhook (Zapier/Make/n8n) |
| `NEXT_PUBLIC_CHECKOUT_*` | Payment link per program (https). Blank → waitlist form |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Analytics (blank → not loaded) |

After changing env vars on Vercel, redeploy so they take effect.

## Lead capture

Forms post to `/api/lead`, which validates, rate-limits (8 per 10 min per IP), drops bots via a hidden honeypot field, then hands the lead to the provider in `LEAD_PROVIDER`. Each lead is JSON:

```json
{ "kind": "bootcamp|waitlist|contact|guide", "name": "", "email": "", "whatsapp": "", "role": "",
  "program": "", "message": "", "consent": true, "source": "/page", "createdAt": "ISO date" }
```

### Google Sheets setup

1. Create a Sheet with headers in row 1: `createdAt, kind, name, email, whatsapp, role, program, message, source`.
2. Extensions → Apps Script, paste:

```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sh.appendRow([d.createdAt, d.kind, d.name, d.email, d.whatsapp || "", d.role || "",
                d.program || "", d.message || "", d.source || ""]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Deploy → New deployment → Web app → Execute as *Me*, access *Anyone*. Copy the URL.
4. Set `LEAD_PROVIDER=sheets` and `GOOGLE_SHEETS_WEBHOOK_URL=<that URL>`.

## Checkout

No payment flow is built in. Each program's "Enroll" button opens its `NEXT_PUBLIC_CHECKOUT_*` URL (e.g. a Razorpay payment page) when set; otherwise it opens a waitlist form.

## Analytics events

With GA4/Pixel set: `cta_click` (any element with `data-track`), `scroll_depth` (25/50/75/100), `quiz_complete`, `bootcamp_signup`, `waitlist_signup`, `contact_submit`, `guide_signup`.

## SEO

Per-page titles, descriptions and canonicals; Organization, Course and FAQPage JSON-LD; generated OG image; `sitemap.xml` and `robots.txt`. Old URLs (`/courses`, `/learning-paths`, `/refund-policy`, …) 308-redirect to their new homes.

## Notes

- Tool logos in `/public/logos` are from the MIT-licensed LobeHub icon set. They are trademarks of their owners and are shown only to name the tools taught; no partnership is implied (the footer says so).
- Light theme only, by design. Motion respects "reduce motion" settings.
- Integrity rules: no invented testimonials, student counts, ratings or logos of "clients"; no fake countdowns. Placeholders are marked `[ADD …]` / `[CONFIRM …]` and listed in `content/TODO.md`.
