# Before launch: what to fill in

Everything here is a placeholder or an assumption. Nothing on the site invents testimonials, student counts, ratings or client logos.

## Must do
- [ ] **Lead capture**: set `LEAD_PROVIDER` (+ its keys) on Vercel, or forms show "Sign-ups aren't connected yet". See README → Lead capture.
- [ ] **Bootcamp date**: `content/bootcamp.ts` → `startsAt` (ISO date). The countdown appears only when this is set.
- [ ] **WhatsApp links**: `content/site.ts` → `whatsapp.communityChannel` and `whatsapp.bootcampGroup`.
- [ ] **Legal pages**: `content/legal.ts`: privacy, terms, refund are drafts with `[TODO …]` lines. Get them reviewed.
- [ ] **Original price**: `content/programs.ts` → `showOriginalPrice`. Keep ₹24,999 struck through only if the Master Class was genuinely sold at that price; otherwise set to `false`.
- [ ] **Checkout links**: `NEXT_PUBLIC_CHECKOUT_*` env vars (Razorpay etc.). Blank = waitlist form.

## Founder
- [ ] Confirm "Genpact" (you wrote "Zenpact") in `content/founders.ts` → `companies`.
- [ ] Founder photo: add to `/public/founders/` and set `photo`.
- [ ] Review the front summary, back bio and founder's note wording.
- [ ] Optional: add a co-founder (see the comment in `content/founders.ts`).

## Content to confirm
- [ ] **Mini programs** (`content/programs.ts`): inclusions (live weekly sessions, recordings, templates, WhatsApp community), durations and prices ₹3,999 / ₹5,999 / ₹7,999 are assumptions.
- [ ] **Master Class curriculum**: marked "Proposed"; confirm the 6 months.
- [ ] **Certificate**: what it is, who issues it.
- [ ] **FAQ** (`content/faq.ts`): `[CONFIRM: recording access for mini programs]`, `[CONFIRM: Hindi or Hinglish support]`.
- [ ] **Live sessions** (`content/sessions.ts`): dates for all sessions; session 2 guest name, role and topics (`[ADD …]`).
- [ ] **Community chat mock**: sample messages are labelled as samples; replace with real ones (with permission) later if you like.

## Media and accounts
- [ ] Intro video: `content/site.ts` → `introVideoUrl` (YouTube/Vimeo embed URL).
- [ ] Socials: Instagram, YouTube, LinkedIn, X URLs in `content/site.ts` (blank ones are hidden).
- [ ] Analytics: `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`.
