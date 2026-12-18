import { sessions, whosNext } from "@content/sessions";
import { liveIntro } from "@content/home";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/ui/Icons";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export function LiveSessions() {
  const visible = sessions.filter((s) => !s.placeholder); // unconfirmed sessions stay hidden
  return (
    <Section id="live-sessions">
      <Heading eyebrow={liveIntro.eyebrow} title={liveIntro.title} lead={liveIntro.lead} />
      <Stagger className={`mt-10 grid gap-5 md:grid-cols-2 ${visible.length > 1 ? "lg:grid-cols-3" : ""}`}>
        {visible.map((s, i) => (
          <StaggerItem key={s.id}>
            <article className="box lift flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-muted">{s.label}</span>
                {i === 0 && (
                  <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-tint-coral px-2.5 py-0.5 text-xs font-extrabold">
                    {s.date && <span className="pulse-dot size-2 rounded-full bg-coral" aria-hidden />}{s.date ? "UP NEXT · LIVE" : "LIVE · MONTHLY"}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight">{s.title}</h3>
              <p className="mt-2 font-semibold">{s.speaker}<span className="font-normal text-muted"> · {s.speakerRole}</span></p>
              <ul className="mt-4 grid gap-1.5 text-sm">
                <li className="flex items-center gap-2"><Icon name="calendar" className="size-4" />{s.date ? formatDate(s.date) : "Date TBA"}{s.time ? ` · ${s.time}` : ""}</li>
                <li className="flex items-center gap-2"><Icon name="clock" className="size-4" />{s.format}</li>
              </ul>
              <div className="mt-4 border-t-2 border-dashed border-ink/25 pt-4">
                <p className="text-sm font-bold">You&apos;ll learn</p>
                <ul className="mt-2 grid gap-1.5 text-sm text-muted">
                  {s.outcomes.map((o) => <li key={o} className="flex gap-2"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-ink" />{o}</li>)}
                </ul>
              </div>
            </article>
          </StaggerItem>
        ))}
        <StaggerItem>
          <article className="relative flex h-full min-h-64 flex-col items-center justify-center overflow-hidden rounded-[var(--radius)] border-2 border-dashed border-ink bg-tint-amber p-6 text-center">
            <span className="float grid size-16 place-items-center rounded-full border-2 border-ink bg-surface font-display text-3xl font-extrabold shadow-brut">?</span>
            <h3 className="mt-4 font-display text-2xl font-extrabold">{whosNext.title}</h3>
            <p className="mt-2 max-w-xs text-muted">{whosNext.text}</p>
          </article>
        </StaggerItem>
      </Stagger>
    </Section>
  );
}
