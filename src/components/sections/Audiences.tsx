import { audiences } from "@content/home";
import { Heading, Section, toneBg } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icons";
import { TiltCard } from "@/components/motion/TiltCard";

const spans = ["md:col-span-2", "md:col-span-1", "md:col-span-1", "md:col-span-2"];
const marks = ["cap", "briefcase", "play", "chart"] as const;

export function Audiences() {
  return (
    <Section id="who" tone="mint">
      <Heading eyebrow={audiences.eyebrow} title={audiences.title} lead={audiences.lead} />
      <Stagger className="mt-10 grid gap-5 md:grid-cols-3">
        {audiences.items.map((a, i) => (
          <StaggerItem key={a.title} className={spans[i]}>
            <TiltCard className="h-full">
              <article className={`box flex h-full min-h-48 flex-col justify-between gap-6 p-6 ${toneBg[a.tone as keyof typeof toneBg]}`}>
                <span className="grid size-12 place-items-center rounded-xl border-2 border-ink bg-surface" aria-hidden><Icon name={marks[i]} /></span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{a.title}</h3>
                  <p className="mt-2 text-lg text-ink/80">{a.text}</p>
                </div>
              </article>
            </TiltCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
