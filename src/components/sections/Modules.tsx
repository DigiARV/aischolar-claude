import { getProgram } from "@content/programs";
import { modulesIntro } from "@content/home";
import { Arrow, Button } from "@/components/ui/Button";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tones = ["bg-tint-coral", "bg-tint-amber", "bg-tint-mint"];

export function Modules({ withHeading = true }: { withHeading?: boolean }) {
  const p = getProgram("master-class");
  return (
    <Section id="modules">
      {withHeading && <Heading eyebrow={modulesIntro.eyebrow} title={modulesIntro.title} lead={modulesIntro.lead} />}
      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {p.curriculum.map((mod, i) => {
          const [month, title] = mod.title.split(" · ");
          return (
            <StaggerItem key={mod.title}>
              <article className="box lift relative h-full overflow-hidden p-6">
                <span aria-hidden className={`absolute -right-3 -top-6 font-display text-[7rem] font-extrabold leading-none text-ink/[0.07]`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`inline-flex rounded-full border-2 border-ink px-3 py-0.5 text-sm font-bold ${tones[i % 3]}`}>{month}</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">{title}</h3>
                <ul className="mt-3 grid gap-1.5 text-muted">
                  {mod.points.map((pt) => <li key={pt} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />{pt}</li>)}
                </ul>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">{p.curriculumNote}</p>
        {withHeading && <Button href="/master-class" variant="secondary" track="modules_more">See the full Master Class <Arrow /></Button>}
      </div>
    </Section>
  );
}
