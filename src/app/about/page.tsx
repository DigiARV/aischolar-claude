import { founders, foundersNote, mission } from "@content/founders";
import { pageMetadata } from "@/lib/seo";
import { Container, Heading, Section, toneBg } from "@/components/ui/Section";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { FlipCard } from "@/components/program/FlipCard";
import { ClosingBanner } from "@/components/sections/ClosingBanner";

export const metadata = pageMetadata({ title: "About us", description: mission.lead, path: "/about" });
const tones = ["amber", "coral", "mint", "amber"] as const;

export default function About() {
  const f = founders[0];
  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-ink bg-tint-amber pb-16 pt-32 sm:pt-40">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Heading as="h1" eyebrow={mission.eyebrow} title={mission.title} lead={mission.lead} />
          {/* Parallax photo block: founder photo (or monogram) with floating shapes */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
            <Parallax speed={30} className="absolute -left-6 top-6 size-24 rounded-[24px] border-2 border-ink bg-coral" ><span /></Parallax>
            <Parallax speed={-40} className="absolute -right-4 bottom-10 size-20 rounded-full border-2 border-ink bg-mint"><span /></Parallax>
            <div className="box relative grid size-full place-items-center overflow-hidden bg-surface">
              {f.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.photo} alt={f.name} className="size-full object-cover" />
              ) : (
                <div className="text-center">
                  <span className="mx-auto grid size-32 place-items-center rounded-full border-2 border-ink bg-amber font-display text-5xl font-extrabold">AY</span>
                  <p className="mt-4 font-display text-2xl font-extrabold">{f.name}</p>
                  <p className="text-sm font-semibold">{f.role}</p>
                  {f.credentials && <p className="mt-2 inline-block rounded-full border-2 border-ink bg-tint-mint px-2.5 py-0.5 text-xs font-bold">{f.credentials}</p>}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Reveal className="mx-auto max-w-3xl">
          <article className="box relative bg-surface p-7 sm:p-12">
            <span className="absolute -top-4 left-8 -rotate-2 rounded-[10px] border-2 border-ink bg-amber px-3 py-1 font-bold">{foundersNote.eyebrow}</span>
            <h2 className="h-display text-4xl sm:text-5xl">{foundersNote.title}</h2>
            <div className="mt-6 grid gap-4 text-lg leading-relaxed">{foundersNote.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <p className="mt-8 font-display text-2xl font-extrabold">{foundersNote.signoff}</p>
          </article>
        </Reveal>
      </Section>

      <Section tone="mint">
        <Heading eyebrow="Your teacher" title="Meet the founder" />
        <div className={`mt-10 grid gap-6 ${founders.length > 1 ? "md:grid-cols-2" : "max-w-xl"}`}>
          {founders.map((x) => <FlipCard key={x.name} f={x} />)}
        </div>
      </Section>

      <Section>
        <Heading eyebrow="What we believe" title="How we teach" />
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mission.values.map((v, i) => (
            <StaggerItem key={v.title}>
              <article className={`box lift h-full p-6 ${toneBg[tones[i]]}`}>
                <h3 className="font-display text-2xl font-extrabold">{v.title}</h3>
                <p className="mt-2">{v.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <ClosingBanner />
    </>
  );
}
