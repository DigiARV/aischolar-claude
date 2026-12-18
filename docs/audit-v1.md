# stepUpwithAI site audit, v1

Date: 2026-12-18 · Build: commit 9a26bd5 (preview of `claude/vibrant-turing-piw0lm`) · Reviewed by: front-end, brand/UI, and conversion reviewers.

## How it was tested
- Production build (`next start`) on localhost.
- Playwright full-page screenshots of all 13 routes at 375, 768, 1280 and 1920 px (light only; the site has no dark mode by design). Contact sheets in `docs/audit/`.
- Automated sweep at 320/375/768/1280/1920: console errors, horizontal overflow, internal link status, tap-target sizes, images without alt, visible placeholder text, heading outline, meta and JSON-LD.
- Reduced-motion run (`prefers-reduced-motion: reduce`), keyboard tab order and focus rings.
- Lighthouse mobile (default throttling) on every main route.

### Raw results
| Check | Result |
|---|---|
| Console errors / warnings | 0 on every route and width |
| Broken internal links | 0 (all 2xx/308) |
| Horizontal scroll, 320–1920 px | None |
| Images without alt | 0 |
| Lighthouse mobile (home) | Perf 99 · A11y 100 · BP 100 · SEO 100 (all other routes 99–100) |
| LCP / CLS / TBT (home) | 0.9 s / 0 / 90 ms |
| JS transferred (home) | 246 KB across 17 scripts (Framer Motion is the largest share) |
| Total page weight (home) | 456 KB |
| Tap targets under 44 px (375 px) | 15–23 per page: footer links (21 px), "See what you'll learn" (20 px), card "Enroll" (40 px), logo link (36 px), "Talk to us" (18 px) |
| Visible placeholders | `[ADD GUEST NAME]`, `[ADD TOPIC 1-3]`, `[CONFIRM: …]` ×2 in FAQs, `[TODO: …]` on all three legal pages, "Intro video, coming soon", "Draft placeholder" legal banners |

## Scores

| # | Area | Score | Why | Ref |
|---|---|---|---|---|
| 1 | First impression | 6/10 | "AI you can actually use." is memorable, but the hero never says *what* you're buying (a 6-month live weekend program, ₹9,999) or for whom; the hero graphic is abstract. | v1-home-375 col 1, v1-home-1280 col 1 |
| 2 | Visual design | 7/10 | Distinctive, consistent, good contrast; feels owned, not templated. But every section is the same outlined-card grid, so rhythm gets monotonous mid-page, and the big empty video placeholder looks unfinished. | v1-home-1280 |
| 3 | Brand & copy | 7/10 | Plain English, no hype, no jargon. Weak spots: "About ₹55 a day. Less than a movie ticket." compares a daily cost to a one-off; "Proposed curriculum" reads as unsure; mini-program pages state unconfirmed inclusions as fact. | v1-home-375 col 3; v1-creators-375 |
| 4 | Motion & graphics | 7/10 | Purposeful, CLS 0, reduced-motion respected (marquee/floats stop, transforms disabled). Some entrance staggers are slow (chat mock reaches 1.7 s), and the pulsing "UP NEXT · LIVE" badge sits on a session with no date. | v1-home-375 col 3 |
| 5 | Conversion | 4/10 | Every "Enroll"/"Join the Master Class" button actually opens a waitlist (no checkout yet), so the label promises something the click doesn't do. No sticky mobile CTA. No social proof at all. Bootcamp has no date. Refund is only defined for the Master Class. On mobile the comparison table hides the stepUpwithAI column. | v1-home-375 col 4 |
| 6 | Mobile experience | 6/10 | No overflow, readable type, CTAs above the fold. But many tap targets are under 44 px, no sticky CTA on long pages (home is ~18,000 px tall at 375), comparison table clipped, stray dashes in "How it works". | v1-home-375 |
| 7 | Performance | 9/10 | 99–100 Lighthouse, LCP 0.9 s, CLS 0. Only real cost is ~246 KB JS, mostly motion. | — |
| 8 | Accessibility | 8/10 | Lighthouse 100, visible focus rings, skip link, labelled forms, reduced motion. Docked for small tap targets. | — |
| 9 | SEO | 8/10 | Titles, canonicals, OG image, Organization/Course/FAQPage JSON-LD, sitemap, robots, single H1 per page. Legal pages have 31–36-character meta descriptions; one shared OG image. | — |
| 10 | Trust & legal | 3/10 | Privacy, terms and refund pages are visible drafts with `[TODO]` lines. No founder photo (monogram only). ₹24,999 struck-through price is not yet verified as a real past price. No mini-program refund terms. No legal entity name. | /privacy, /terms, /refund |
| 11 | Content integrity | 5/10 | Good: no invented testimonials, counters, ratings or client logos; no fake countdown. Bad: placeholder text is visible to visitors on 10 of 13 pages, and assumed mini-program inclusions are presented as facts. | see placeholders row above |

**Overall:** a well-built, fast, accessible site with a real visual identity, but **not launch-ready**: it can't take money, its legal pages are drafts, and visitors can see placeholder text.

## Top 10 problems (ranked by impact on conversion and credibility)

1. **Visible placeholder text** (`[ADD …]`, `[CONFIRM …]`, `[TODO …]`, "Intro video, coming soon"). *Why:* first-time buyers read this as "unfinished / not real" and leave. *Fix:* hide anything unfinished until real content exists; keep it tracked in `content/TODO.md`.
2. **Legal pages are drafts.** *Why:* Indian first-time online buyers look for refund and privacy terms before paying; payment gateways (Razorpay) also require them. *Fix:* supply reviewed privacy, terms and refund text.
3. **Buy buttons say "Enroll" but open a waitlist.** *Why:* mismatched expectation erodes trust at the exact moment of intent. *Fix:* until a checkout URL exists, label the button "Join the waitlist"; switch back automatically when one is set.
4. **Unverified "original price" ₹24,999.** *Why:* a strike-through price that was never charged is a deceptive-pricing risk (India's CCPA dark-pattern guidelines, 2023) and a credibility risk. *Fix:* show it only if it was genuinely charged; otherwise drop it and keep "Intro price".
5. **No social proof and no founder photo.** *Why:* the founder story (Ex-IBM, IIM) is the strongest trust asset, but a monogram undercuts it, and there are zero student voices. *Fix:* add a real photo now; add real testimonials after the first cohort/bootcamp (never invented).
6. **Comparison table hides the stepUpwithAI column on mobile.** *Why:* most visitors are on mobile; they see a column of ✕ and never the ✓ column. *Fix:* fit the table to 375 px without horizontal scroll.
7. **No sticky mobile CTA.** *Why:* the home page is ~18,000 px tall on a phone; after the hero, the next CTA can be several screens away. *Fix:* a slim bottom bar ("Join · ₹9,999" / "Free bootcamp") that appears after the hero.
8. **Hero doesn't state the offer.** *Why:* in 3 seconds a visitor learns the attitude but not the product, length, format or price. *Fix:* a one-line offer under the headline, e.g. "6-month live AI Master Class · weekends · no coding · ₹9,999".
9. **Refund defined only for the Master Class.** *Why:* mini-program pages link to a refund FAQ that doesn't cover them. *Fix:* decide and state a mini-program refund rule; use the same wording everywhere.
10. **Tap targets under 44 px.** *Why:* mis-taps on footer and card links on small phones. *Fix:* give every link and button at least a 44 px hit area.

Also noted (lower impact): "Less than a movie ticket" comparison is logically weak; "Proposed curriculum" label; pulsing "UP NEXT · LIVE" on an undated session; stray connector dashes in mobile "How it works"; short legal meta descriptions; bootcamp has no date.

## Fix plan

### A. Safe to do now: done (commits 7ba94d7, 2c3ce75, 2eb67d7, 355ad35)
- A1. Hide unfinished content from visitors: undated guest-session placeholder card, intro-video placeholder block, `[CONFIRM …]` notes inside FAQ answers. All remain listed in `content/TODO.md` and reappear automatically when real content is added.
- A2. Only show the pulsing "UP NEXT" badge when a session has a real date.
- A3. CTA labels match destination: "Join the waitlist" while no checkout URL is set; "Enroll now" / "Join the Master Class" once one is.
- A4. Comparison table fits 320–375 px with both columns visible.
- A5. Tap targets ≥ 44 px (footer links, card links, small buttons, logo, inline links).
- A6. Remove stray connector dashes in mobile "How it works".
- A7. Longer, specific meta descriptions for privacy, terms and refund.
- A8. About page: "Photo coming soon" note replaced by the verified credentials chip.

Verified after A: 0 console errors, 0 broken links, no overflow 320–1920 px, 27/27 interaction tests pass, Lighthouse mobile 100/100/100/100 on home, creators, about and privacy (LCP 0.8–0.9 s, CLS 0). Remaining tap-target flags are the visually hidden skip link and checkboxes whose whole label is clickable. Still visible to visitors: legal `[TODO]` text and draft banners (needs your text), "Date to be announced" (bootcamp) and "Proposed curriculum" (both honest, see B).

### B. Needs your approval (not implemented)
1. **Hero offer line.** Add one line under the headline: "6-month live AI Master Class · weekend classes · no coding · ₹9,999 intro price". *Recommend: yes.* Biggest first-impression gain.
2. **Sticky mobile CTA bar.** Slim bottom bar on phones after the hero: "Master Class ₹9,999" + "Free bootcamp". Hides near the footer and on form pages. *Recommend: yes.*
3. **Original price ₹24,999.** Set `showOriginalPrice: false` unless the Master Class was genuinely sold at ₹24,999. *Recommend: hide it until you can prove it.* "Intro price" alone is honest and still persuasive.
4. **Mini-program refund rule.** Proposed: "7-day refund on every paid program", same wording everywhere. *Recommend: yes, if you can honour it;* otherwise tell me your rule.
5. **Mini-program inclusions.** Pages currently state "Live weekly sessions", "Recordings of every session", "WhatsApp community" as facts; these were my assumptions. *Recommend: confirm or correct each; until then I can soften to "What you'll get (format confirmed at launch)".*
6. **Cost comparison copy.** Replace "About ₹55 a day. Less than a movie ticket." with "About ₹55 a day for six months: less than one dinner out a month." *Recommend: yes.* Same honest maths, a fair comparison.
7. **"Proposed curriculum" label.** Change to "Curriculum (topics refreshed as AI tools change)". *Recommend: yes, once you're happy with the 6 months.*
8. **Draft legal text.** I write plain-English standard drafts for privacy, terms and refund (India, DPDP Act-aware) to replace the `[TODO]` lines, clearly marked for lawyer review. *Recommend: yes.* Better than visible TODOs; still needs a lawyer.
9. **Bootcamp without a date.** Change the form heading to "Get the date first" and the CTA to "Notify me", until a date is set; switch back automatically when `startsAt` is filled. *Recommend: yes.*
10. **Visual rhythm.** Break the uniform card grid mid-page: turn the "Who it's for" bento into a horizontal-scroll carousel on mobile and make "Stay current" a full-bleed dark band. *Recommend: optional, after 1–9.*
11. **Social proof slot.** Add an empty-by-default testimonials section that renders only when real quotes (with name and consent) are added to `/content`. *Recommend: yes;* nothing shows until you have real ones.

## B, revised after widening the benchmark (2026-12-18)

B6 is done (commit 1518161): "About ₹55 a day. Less than a café coffee." The comparison is now with a café coffee (~₹200) and a food-delivery order (~₹400), which are everyday spends of the same kind.

You asked to look beyond marketian.io and zerotoinfinitywithai.com, so the list below also draws on patterns from four groups:
- Cohort-course platforms: Maven, Reforge, Section.
- Premium education brands: MasterClass, Coursera.
- Indian AI and upskilling sellers whose audience is first-time online buyers: GrowthSchool, Outskill, be10x, Scaler.
- Product sites known for polish: Linear, Stripe, Framer.

Nothing is copied. Each item takes a pattern and keeps it honest.

### Original items, still pending
1. **Hero offer line.** Recommend yes.
2. **Sticky mobile CTA bar.** Recommend yes.
3. **Hide ₹24,999** unless it was really charged. Recommend yes.
4. **One refund rule for all paid programs.** Needs your rule.
5. **Mini-program inclusions.** Needs your confirmation.
7. **Rename "Proposed curriculum".** Recommend yes.
8. **Draft legal text** for lawyer review. Recommend yes.
9. **"Notify me" bootcamp until a date exists.** Recommend yes.
10. **Visual rhythm** of the mid-page card grid. Optional.
11. **Testimonials slot** that stays hidden until real quotes exist. Recommend yes.

### New, from the wider benchmark
12. **"What you'll build" gallery** (Reforge/Maven pattern: show outputs, not topics). Six cards, one per month: a prompt library, a weekly content calendar, a lead follow-up automation, your own AI assistant, and so on. Each is drawn as a small UI mock in the site's style. Buyers pay for outcomes they can picture. Recommend yes.
13. **Credibility strip under the hero** (common in Indian upskilling sites, done quieter). One line: "Taught by Anuj Yadav · Ex-IBM · IIM alumnus · has worked with teams at IBM, Citi, HSBC, Goldman Sachs…". Plain text, no company logos, because logos imply endorsement. Recommend yes, once you confirm the wording "has worked with".
14. **Certificate preview** (very common for Indian buyers, who often share certificates on LinkedIn). A clean visual of the certificate, labelled "Sample". Recommend yes, if you confirm the certificate exists and what it says.
15. **Weekly schedule card** (Maven pattern: logistics remove doubt). "Saturday 2-hr live class · Sunday 2-hr lab · monthly Model Update", with times in IST. Recommend yes. Needs the actual times.
16. **Free lead magnet** (Maven "lightning lesson" / Stripe-docs generosity). A free "10 prompts that save an hour a week" PDF in exchange for an email. This builds a list before payments are live. Recommend yes. I can write the PDF content.
17. **WhatsApp "Ask a question" button** (standard on Indian course sites; first-time buyers want a human). A small floating button, shown only when a WhatsApp number is set. Recommend yes.
18. **Premium details** (Linear/Stripe polish):
    - a hero product moment: an animated "AI assistant answering an email" mock, replacing the abstract step cards;
    - a dark section band for contrast;
    - a subtle noise texture on tinted blocks.

    Recommend yes for the hero mock, which is the biggest first-impression upgrade. The rest is optional.
19. **Payment reassurance line**, shown once Razorpay is live: "Pay by UPI, card or net banking · secure checkout by Razorpay". Recommend: add it with the checkout link.

Deliberately not recommended, although common on Indian course sites:
- fake countdowns;
- "only 3 seats left";
- inflated "₹50,000 worth of bonuses" stacks;
- ₹9 webinar funnels with aggressive upsells;
- exit-intent pop-ups.

These convert in the short term but damage the premium, honest brand you are building.

## Step 5: re-audit after A + approved B (2026-12-18)

Approved B items built: B1, B2, B3, B6, B7, B8, B9, B11, B12, B16, B17 and B18. Each has a before/after image in `docs/audit/b/`. Not built (waiting on you): B4, B5, B10, B13, B14, B15 and B19.

### Same checks as Step 1
| Check | Before | After |
|---|---|---|
| Console errors | 0 | 0 |
| Broken links / 404s | 0 | 0 |
| Horizontal scroll, 320–1920 px | none | none |
| Tap targets under 44 px (375 px) | 15–23 per page | 0 real ones (the remaining flags are the hidden skip link and checkboxes whose label is clickable) |
| Visible placeholders | `[ADD]`, `[CONFIRM]`, `[TODO]`, "coming soon", draft banners | none. Only the honest "Date to be announced" for the bootcamp |
| Interaction tests | 27/27 | 27/27 |
| Lighthouse mobile | 99–100 on every route | Home 97/100/100/100; all other routes 99–100 / 100 / 100 / 100 |
| LCP / CLS (home) | 0.9 s / 0 | 0.9 s / 0 |
| TBT (home) | 80–90 ms | 190 ms (hero animation plus more sections; still well inside "good") |
| JS transferred (home) | 246 KB | 248 KB |
| Home length at 375 px | ~18,200 px | ~19,900 px (+2 sections; the sticky bar keeps a CTA one tap away) |

### Scores
| # | Area | Before | After | Why it moved, or didn't |
|---|---|---|---|---|
| 1 | First impression | 6 | 8 | The hero now states the offer and price and shows AI doing a real task. Not 9: there's still no face or video, so the brand is unknown in the first 3 seconds. |
| 2 | Visual design | 7 | 8 | The hero product moment and the build mocks break up the card grid. Still card-heavy mid-page (B10 not done). |
| 3 | Brand & copy | 7 | 8 | Fair cost comparison, no "Proposed", buttons say what they do. |
| 4 | Motion & graphics | 7 | 8 | The hero animation is purposeful, the broken progress line is fixed, everything is static under reduced motion. Home TBT rose. |
| 5 | Conversion | 4 | 6 | Sticky phone bar, lead magnet, honest CTAs, clear refund. Capped by no checkout, no testimonials and no bootcamp date. |
| 6 | Mobile | 6 | 8 | Sticky bar, 44 px targets, comparison table fits 320 px. The home page is long. |
| 7 | Performance | 9 | 9 | 97–100. Home TBT went from 80 to 190 ms. |
| 8 | Accessibility | 8 | 9 | Tap targets fixed, reduced motion respected, labelled forms. |
| 9 | SEO | 8 | 9 | Specific meta on every page, schema intact. |
| 10 | Trust & legal | 3 | 6 | Real legal text, honest price, clear refund. Missing: lawyer review, legal entity/address, grievance officer, founder photo, testimonials. |
| 11 | Content integrity | 5 | 9 | Nothing invented, nothing placeholder visible. |

**Verdict:** credible and well built, but not ready to take money until checkout, the legal entity details, a lawyer's review and a bootcamp date are in place.
