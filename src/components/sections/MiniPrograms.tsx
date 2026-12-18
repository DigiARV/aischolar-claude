import { miniPrograms } from "@content/programs";
import { miniIntro } from "@content/home";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ProgramCard } from "@/components/program/ProgramCard";

export function MiniPrograms({ exclude }: { exclude?: string }) {
  const list = miniPrograms.filter((p) => p.id !== exclude);
  return (
    <Section id="mini-programs">
      <Heading eyebrow={miniIntro.eyebrow} title={exclude ? "Other mini programs" : miniIntro.title} lead={exclude ? undefined : miniIntro.lead} />
      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <StaggerItem key={p.id} className="h-full"><ProgramCard p={p} /></StaggerItem>)}
      </Stagger>
    </Section>
  );
}
