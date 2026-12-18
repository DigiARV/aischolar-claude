import { hero } from "@content/home";
import { Arrow, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { CursorGlow } from "@/components/graphics/CursorGlow";
import { HeroStage } from "@/components/graphics/HeroStage";

const words = (s: string, start: number) => s.split(" ").map((w, k) => <span key={w + k} className="word" style={{ ["--i" as string]: start + k }}>{w}&nbsp;</span>);

export function Hero() {
  const before = hero.titleBefore.split(" ").length;
  return (
    <section className="relative overflow-hidden pb-10 pt-32 sm:pb-16 sm:pt-40">
      <div aria-hidden className="blob -left-40 top-10 size-[34rem] opacity-70" style={{ background: "radial-gradient(circle, var(--tint-amber), transparent 65%)" }} />
      <div aria-hidden className="blob -right-40 top-40 size-[30rem] opacity-70 [animation-delay:-9s]" style={{ background: "radial-gradient(circle, var(--tint-mint), transparent 65%)" }} />
      <CursorGlow />
      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-ink bg-tint-mint px-4 py-1.5 text-sm font-bold">
            <span className="pulse-dot size-2.5 rounded-full bg-coral" aria-hidden />{hero.sticker}
          </p>
          <h1 className="h-display mt-6 text-[3rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem]">
            {words(hero.titleBefore, 0)}
            <span className="word" style={{ ["--i" as string]: before }}><span className="hl hl-draw">{hero.titleHighlight}</span>&nbsp;</span>
            {words(hero.titleAfter, before + 1)}
          </h1>
          <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-muted sm:text-xl">{hero.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={hero.primary.href} size="lg" track="hero_join">{hero.primary.label} <Arrow /></Button>
            <Button href={hero.secondary.href} size="lg" variant="secondary" track="hero_bootcamp">{hero.secondary.label}</Button>
          </div>
        </div>
        <div className="min-w-0"><HeroStage /></div>
      </Container>
    </section>
  );
}
