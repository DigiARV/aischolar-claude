# Before launch: what to fill in

Everything here is a placeholder or an assumption. Nothing on the site invents testimonials, student counts, ratings or client logos.

## Must do
- [ ] **Lead capture**: set `LEAD_PROVIDER` (+ its keys) on Vercel, or forms show "Sign-ups aren't connected yet". See README → Lead capture.
- [ ] **Bootcamp date**: `content/bootcamp.ts` → `startsAt` (ISO date). The countdown appears only when this is set.
- [ ] **WhatsApp links**: `content/site.ts` → `whatsapp.communityChannel` and `whatsapp.bootcampGroup`.
- [ ] **Legal pages**: `content/legal.ts` now has plain-English drafts (privacy, terms, refund). Before taking payments: (1) have a lawyer review them; (2) add your legal entity name, registered address and a grievance officer name (Indian e-commerce and data-protection rules expect these); (3) confirm the refund timings (reply within 2 working days, refund within 7 working days) and the 7-day Master Class refund; (4) set the mini-program refund rule before they go on sale.
- [ ] **Original price**: ₹24,999 is now hidden (`showOriginalPrice: false` in `content/programs.ts`). Turn it back on only if the Master Class was genuinely sold at that price.
- [ ] **Checkout links**: `NEXT_PUBLIC_CHECKOUT_*` env vars (Razorpay etc.). Blank = the buy button reads "Join the waitlist" and opens a waitlist form; once set it reads "Enroll now" / "Join the Master Class".

## Founder
- [ ] Confirm "Genpact" (you wrote "Zenpact") in `content/founders.ts` → `companies`.
- [ ] Founder photo: add to `/public/founders/` and set `photo`.
- [ ] Review the front summary, back bio and founder's note wording.
- [ ] Optional: add a co-founder (see the comment in `content/founders.ts`).

## Content to confirm
- [ ] **Mini programs** (`content/programs.ts`): inclusions (live weekly sessions, recordings, templates, WhatsApp community), durations and prices ₹3,999 / ₹5,999 / ₹7,999 are assumptions.
- [ ] **Master Class curriculum**: marked "Proposed"; confirm the 6 months.
- [ ] **Certificate**: what it is, who issues it.
- [ ] **FAQ** (`content/faq.ts`): confirm recording access for mini programs, and whether Hindi/Hinglish is supported (see the `TODO(confirm)` comments; nothing is shown to visitors until you add it).
- [ ] **Live sessions** (`content/sessions.ts`): dates for all sessions; session 2 guest name, role and topics. Session 2 is hidden on the site until you fill it in and remove `placeholder: true`. The "UP NEXT" pulse badge appears only once session 1 has a date.
- [ ] **Community chat mock**: sample messages are labelled as samples; replace with real ones (with permission) later if you like.

## Optional, hidden until filled
- [ ] WhatsApp "Ask a question" number: `content/site.ts` → `whatsapp.chatNumber`.
- [ ] Testimonials: `content/testimonials.ts` (real quotes with written permission only).

## Media and accounts
- [ ] Intro video: `content/site.ts` → `introVideoUrl` (YouTube/Vimeo embed URL). The video section is hidden until this is set.
- [ ] Socials: Instagram, YouTube, LinkedIn, X URLs in `content/site.ts` (blank ones are hidden).
- [ ] Analytics: `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`.
