"use client";
import { m } from "framer-motion";
import { stayCurrent } from "@content/home";
import { Icon } from "@/components/ui/Icons";
import { Heading, Section } from "@/components/ui/Section";

const months = ["M1", "M2", "M3", "M4", "M5", "M6"];

export function StayCurrent() {
  return (
    <Section id="stay-current" tone="amber">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Heading eyebrow={stayCurrent.eyebrow} title={stayCurrent.title} lead={stayCurrent.lead} />
          <ul className="mt-6 grid gap-3">
            {stayCurrent.points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold"><span className="grid size-7 place-items-center rounded-lg border-2 border-ink bg-mint"><Icon name="check" className="size-4" /></span>{p}</li>
            ))}
          </ul>
        </div>
        <div className="box bg-surface p-6 sm:p-8" role="img" aria-label="Timeline: a Model Update live session every month for six months">
          <p className="font-display text-xl font-extrabold">Your 6 months</p>
          <div className="relative mt-8">
            <div className="absolute left-0 right-0 top-5 h-1 rounded-full bg-ink/10" />
            <m.div className="absolute left-0 right-0 top-5 h-1 origin-left rounded-full bg-coral" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }} />
            <div className="relative grid grid-cols-6">
              {months.map((mo, i) => (
                <m.div key={mo} className="flex flex-col items-center gap-2" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: 0.2 + i * 0.2, type: "spring", stiffness: 260, damping: 16 }}>
                  <span className="grid size-11 place-items-center rounded-full border-2 border-ink bg-amber text-xs font-extrabold shadow-brut-sm">LIVE</span>
                  <span className="text-sm font-bold">{mo}</span>
                </m.div>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border-2 border-ink bg-tint-mint p-4"><p className="font-bold">Monthly Model Update</p><p className="text-sm text-muted">What&apos;s new in AI, and what&apos;s worth using.</p></div>
            <div className="rounded-xl border-2 border-ink bg-tint-coral p-4"><p className="font-bold">Recordings refreshed</p><p className="text-sm text-muted">When tools change, lessons are updated.</p></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
