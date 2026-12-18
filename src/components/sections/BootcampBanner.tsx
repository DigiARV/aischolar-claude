import { bootcamp, byDate } from "@content/bootcamp";
import { formatDate } from "@/lib/format";
import { Arrow, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Countdown } from "@/components/graphics/Countdown";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

export function BootcampBanner() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="bootcamp-banner">
      <Container>
        <Reveal>
          <div className="box relative overflow-hidden bg-mint p-8 sm:p-12">
            <Parallax speed={40} className="pointer-events-none absolute -right-10 -top-10 hidden sm:block">
              <div className="size-48 rotate-12 rounded-[32px] border-2 border-ink bg-amber" />
            </Parallax>
            <Parallax speed={-30} className="pointer-events-none absolute -bottom-12 right-40 hidden md:block">
              <div className="size-28 rounded-full border-2 border-ink bg-coral" />
            </Parallax>
            <div className="relative max-w-2xl">
              <span className="inline-flex rounded-full border-2 border-ink bg-surface px-3 py-1 text-sm font-bold">{bootcamp.banner.eyebrow}</span>
              <h2 id="bootcamp-banner" className="h-display mt-4 text-4xl sm:text-5xl">{bootcamp.banner.title}</h2>
              <p className="mt-3 text-lg">{bootcamp.startsAt ? formatDate(bootcamp.startsAt) : bootcamp.dateLabel} · {bootcamp.durationLabel}</p>
              {bootcamp.startsAt && <div className="mt-5"><Countdown to={bootcamp.startsAt} /></div>}
              <Button href="/bootcamp" variant="dark" size="lg" className="mt-7" track="banner_bootcamp">{byDate(bootcamp.banner.cta, bootcamp.banner.ctaNoDate)} <Arrow /></Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
