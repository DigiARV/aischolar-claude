import { builds, buildsIntro, mockCopy, type BuildMock } from "@content/builds";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tones = ["bg-tint-coral", "bg-tint-amber", "bg-tint-mint"];
const chip = "rounded-lg border-2 border-ink bg-surface px-2.5 py-1.5 text-[13px] font-semibold leading-tight";

/** Small illustrative UI for each build. Decorative: the card text says the same thing. */
function Mock({ kind }: { kind: BuildMock }) {
  switch (kind) {
    case "prompts":
      return <div className="grid gap-2">{mockCopy.prompts.map((p, i) => <div key={p} className={`${chip} flex items-center gap-2`}><span className={`size-2.5 shrink-0 rounded-full border-2 border-ink ${["bg-coral", "bg-amber", "bg-mint"][i]}`} />{p}</div>)}</div>;
    case "email":
      return (
        <div className={`${chip} grid gap-2 p-3`}>
          <div className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full border-2 border-ink bg-tint-mint text-[11px] font-extrabold">R</span><span className="font-bold">{mockCopy.email.from}</span></div>
          <p className="font-normal text-muted">{mockCopy.email.line}</p>
          <span className="justify-self-end rounded-md border-2 border-ink bg-mint px-2 py-0.5 text-xs font-bold">{mockCopy.email.status}</span>
        </div>
      );
    case "calendar":
      return (
        <div className="grid grid-cols-7 gap-1">
          {mockCopy.calendar.days.map((d, i) => (
            <div key={i} className="grid gap-1 text-center">
              <span className="text-[11px] font-bold text-muted">{d}</span>
              <span className={`grid h-14 place-items-center rounded-md border-2 border-ink text-[10px] font-bold [writing-mode:vertical-rl] ${mockCopy.calendar.items[i] ? ["bg-coral", "bg-amber", "bg-mint"][i % 3] : "bg-surface"}`}>{mockCopy.calendar.items[i]}</span>
            </div>
          ))}
        </div>
      );
    case "campaign":
      return <div className="grid gap-2">{mockCopy.campaign.map((c, i) => <div key={c.tag} className={`${chip} flex items-center gap-2`}><span className="grid size-6 shrink-0 place-items-center rounded-md border-2 border-ink bg-tint-amber text-xs font-extrabold">{c.tag}</span>{c.text}{i === 1 && <span className="ml-auto rounded-md border-2 border-ink bg-mint px-1.5 text-[11px] font-bold">Best</span>}</div>)}</div>;
    case "automation":
      return (
        <div className="flex items-center gap-1">
          {mockCopy.automation.map((s, i) => (
            <div key={s} className="flex min-w-0 flex-1 items-center gap-1">
              <span className={`${chip} min-w-0 flex-1 px-1.5 text-center text-[12px] ${["bg-tint-coral", "bg-tint-amber", "bg-tint-mint"][i]}`}>{s}</span>
              {i < 2 && <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden><path d="M2 6h7M6 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
          ))}
        </div>
      );
    case "assistant":
      return (
        <div className="grid gap-2">
          <p className={`${chip} justify-self-end bg-tint-mint`}>{mockCopy.assistant.q}</p>
          <p className={`${chip} max-w-[90%] font-normal`}>{mockCopy.assistant.a}</p>
        </div>
      );
  }
}

/** Outputs, not topics: one thing you build each month. Scrolls sideways on phones. */
export function Builds({ id = "builds" }: { id?: string }) {
  return (
    <Section id={id}>
      <Heading eyebrow={buildsIntro.eyebrow} title={buildsIntro.title} lead={buildsIntro.lead} />
      <Stagger className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        {builds.map((b, i) => (
          <StaggerItem key={b.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <article className="box lift flex h-full flex-col overflow-hidden">
              <div className={`border-b-2 border-ink p-4 ${tones[i % 3]}`} aria-hidden><div className="flex min-h-[8.5rem] flex-col justify-center"><Mock kind={b.mock} /></div></div>
              <div className="p-5">
                <span className="text-sm font-bold text-muted">Month {b.month}</span>
                <h3 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight">{b.title}</h3>
                <p className="mt-2 text-muted">{b.text}</p>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
