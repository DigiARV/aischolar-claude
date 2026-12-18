import { bootcamp, byDate } from "@content/bootcamp";
import { getProgram } from "@content/programs";
import { courseJsonLd, jsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/ui/Icons";
import { Container, Eyebrow, Heading, Section } from "@/components/ui/Section";
import { Countdown } from "@/components/graphics/Countdown";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqSection } from "@/components/sections/FaqSection";

const p = getProgram("bootcamp");
export const metadata = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: "/bootcamp" });

export default function BootcampPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseJsonLd(p))} />
      <section className="relative overflow-hidden border-b-2 border-ink bg-tint-mint pb-16 pt-32 sm:pt-40">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="min-w-0">
            <Eyebrow>Free · live · beginner friendly</Eyebrow>
            <h1 className="h-display mt-5 text-[2.8rem] sm:text-6xl">{bootcamp.title}</h1>
            <p className="mt-5 text-lg leading-relaxed sm:text-xl">{bootcamp.lead}</p>
            <ul className="mt-6 grid gap-2 font-semibold">
              <li className="flex items-center gap-2"><Icon name="calendar" className="size-5" />{bootcamp.startsAt ? formatDate(bootcamp.startsAt) : bootcamp.dateLabel}</li>
              <li className="flex items-center gap-2"><Icon name="clock" className="size-5" />{bootcamp.durationLabel}</li>
            </ul>
            {bootcamp.startsAt && <div className="mt-6"><Countdown to={bootcamp.startsAt} /></div>}
          </div>
          <div className="box bg-surface p-6 sm:p-8">
            <h2 className="h-display text-3xl">{byDate(bootcamp.form.title, bootcamp.form.titleNoDate)}</h2>
            <p className="mb-6 mt-2 text-muted">{byDate(bootcamp.form.lead, bootcamp.form.leadNoDate)}</p>
            <LeadForm kind="bootcamp" program="bootcamp" />
          </div>
        </Container>
      </section>
      <Section>
        <Heading eyebrow="What we'll cover" title="Two hours, four parts" />
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bootcamp.agenda.map((a, i) => (
            <StaggerItem key={a.title}>
              <article className="box lift h-full p-6">
                <span className="grid size-11 place-items-center rounded-full border-2 border-ink bg-amber font-display text-xl font-extrabold">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-extrabold">{a.title}</h3>
                <p className="mt-2 text-muted">{a.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <FaqSection ids={["bootcamp-free", "coding", "who", "language"]} title="Bootcamp questions" />
    </>
  );
}
