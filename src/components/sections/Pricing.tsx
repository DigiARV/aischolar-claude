"use client";
import { m } from "framer-motion";
import { getProgram } from "@content/programs";
import { costStrip, pricingIntro } from "@content/home";
import { inr } from "@/lib/format";
import { CountUp } from "@/components/motion/CountUp";
import { Icon } from "@/components/ui/Icons";
import { Eyebrow, Heading, Section } from "@/components/ui/Section";
import { CheckoutButton } from "@/components/forms/CheckoutButton";

/** Hero pricing card for the Master Class, plus the cost-in-perspective strip. */
export function Pricing({ heading = true }: { heading?: boolean }) {
  const p = getProgram("master-class");
  const price = p.priceInr!;
  const monthly = p.monthlyOver ? Math.round(price / p.monthlyOver) : null;
  const max = Math.max(...costStrip.items.map((c) => c.amount));
  return (
    <Section id="pricing" tone="amber">
      {heading && <Heading eyebrow={pricingIntro.eyebrow} title={pricingIntro.title} center className="mb-12" />}
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="box relative bg-surface p-6 sm:p-8">
          <span className="absolute -top-4 right-5 rotate-3 rounded-[10px] border-2 border-ink bg-mint px-3 py-1 font-extrabold shadow-brut-sm">Intro price</span>
          <Eyebrow>{p.name} · {p.duration}</Eyebrow>
          <div className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-1">
            {p.showOriginalPrice && p.originalPriceInr && (
              <span className="relative font-display text-2xl font-bold text-muted">
                <span className="sr-only">Was </span>{inr(p.originalPriceInr)}
                <m.span aria-hidden className="absolute left-[-4%] right-[-4%] top-1/2 h-[3px] origin-left -rotate-6 rounded bg-coral" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} />
              </span>
            )}
            <span className="font-display text-6xl font-extrabold tracking-tight [background:linear-gradient(transparent_62%,var(--amber)_62%)] sm:text-7xl">
              <span className="sr-only">Now </span><CountUp to={price} format={inr} />
            </span>
          </div>
          {monthly && <p className="mt-2 text-muted">About {inr(monthly)} a month over {p.monthlyOver} months, one payment</p>}
          <ul className="mt-6 grid gap-2.5">
            {p.inclusions.map((x) => (
              <li key={x} className="flex items-start gap-3 font-medium"><span className="grid size-6 shrink-0 place-items-center rounded-lg border-2 border-ink bg-mint"><Icon name="check" className="size-3.5" /></span>{x}</li>
            ))}
          </ul>
          <CheckoutButton program="master-class" name={p.name} label="Join the Master Class" size="lg" className="mt-7 w-full" />
          <p className="mt-4 flex items-center gap-2 rounded-xl border-2 border-dashed border-ink bg-tint-mint p-3 font-semibold">
            <Icon name="refund" className="size-5 shrink-0" />7-day refund. <a href="/refund" className="tap underline">Read the refund policy</a>
          </p>
        </div>
        <div>
          <Eyebrow>{costStrip.eyebrow}</Eyebrow>
          <h3 className="h-display mt-4 text-4xl sm:text-5xl">{costStrip.title}</h3>
          <ul className="mt-8 grid gap-4">
            {costStrip.items.map((c, i) => (
              <li key={c.label} className={`box p-4 ${c.highlight ? "bg-surface ring-4 ring-amber/60" : "bg-surface"}`}>
                <div className="flex flex-wrap justify-between gap-2 font-bold"><span>{c.label}</span><span>{c.value} <span className="font-medium text-muted">{c.unit}</span></span></div>
                <div className="mt-3 h-5 overflow-hidden rounded-lg border-2 border-ink bg-bg" aria-hidden>
                  <m.div className={`h-full origin-left border-r-2 border-ink ${c.highlight ? "bg-amber" : i === 0 ? "bg-coral" : "bg-tint-coral"}`} style={{ width: `${Math.max((c.amount / max) * 100, 4)}%` }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 * i }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{costStrip.note}</p>
        </div>
      </div>
    </Section>
  );
}
