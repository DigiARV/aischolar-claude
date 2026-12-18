import Link from "next/link";
import type { Program } from "@content/programs";
import { inr, usd } from "@/lib/format";
import { Icon } from "@/components/ui/Icons";
import { toneBg } from "@/components/ui/Section";
import { TiltCard } from "@/components/motion/TiltCard";
import { CheckoutButton } from "@/components/forms/CheckoutButton";

/** Mini-program card: badge, one-line hook, price, enroll. */
export function ProgramCard({ p }: { p: Program }) {
  return (
    <TiltCard className="h-full">
      <article className="box flex h-full flex-col overflow-hidden">
        <div className={`relative grid h-32 place-items-center border-b-2 border-ink ${toneBg[p.tone]}`}>
          <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-surface px-2.5 py-0.5 text-xs font-bold">{p.badge}</span>
          <span className="grid size-16 place-items-center rounded-2xl border-2 border-ink bg-surface shadow-brut-sm"><Icon name={p.icon} className="size-8" /></span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight">
            <Link href={`/${p.slug}`} className="tap hover:underline">{p.name}</Link>
          </h3>
          <p className="font-medium text-muted">{p.hook}</p>
          <p className="text-sm text-muted">{p.duration}</p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t-2 border-dashed border-ink pt-4">
            <p className="font-display text-2xl font-extrabold">
              {p.priceInr ? inr(p.priceInr) : "Free"}
              {p.priceUsd && <span className="ml-1.5 text-sm font-semibold text-muted">({usd(p.priceUsd)})</span>}
            </p>
            <CheckoutButton program={p.id} name={p.name} label="Enroll" waitlistLabel="Join waitlist" size="sm" />
          </div>
          <Link href={`/${p.slug}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">See what you&apos;ll learn</Link>
        </div>
      </article>
    </TiltCard>
  );
}
