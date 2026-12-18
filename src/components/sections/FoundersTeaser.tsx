import { founders, foundersNote } from "@content/founders";
import { foundersTeaser } from "@content/home";
import { Arrow, Button } from "@/components/ui/Button";
import { Heading, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { FlipCard } from "@/components/program/FlipCard";

export function FoundersTeaser() {
  return (
    <Section id="founders" tone="mint">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <Heading eyebrow={foundersTeaser.eyebrow} title={foundersTeaser.title} lead={foundersNote.paragraphs[0]} />
          <Button href="/about" variant="secondary" className="mt-8" track="founders_more">{foundersTeaser.cta} <Arrow /></Button>
        </div>
        <div className={`grid gap-6 ${founders.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {founders.map((f, i) => <Reveal key={f.name} delay={i * 0.1} className="h-full"><FlipCard f={f} /></Reveal>)}
        </div>
      </div>
    </Section>
  );
}
