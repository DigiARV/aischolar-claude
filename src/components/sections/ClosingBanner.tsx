import { closing } from "@content/home";
import { Arrow, Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Magnetic } from "@/components/motion/Magnetic";

export function ClosingBanner({ title = closing.title }: { title?: string }) {
  return (
    <section className="relative overflow-hidden border-t-2 border-ink bg-coral py-24 sm:py-32" aria-labelledby="closing">
      <div aria-hidden className="gradient-run absolute inset-y-0 left-0 w-[200%] opacity-80" style={{ background: "linear-gradient(90deg, var(--coral), var(--amber), var(--tint-coral), var(--coral), var(--amber), var(--tint-coral), var(--coral))" }} />
      <div aria-hidden className="absolute inset-0 opacity-25 [background-image:radial-gradient(var(--ink)_1.2px,transparent_1.2px)] [background-size:22px_22px]" />
      <Container className="relative text-center">
        <h2 id="closing" className="h-display mx-auto max-w-4xl text-5xl sm:text-7xl lg:text-8xl">{title}</h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Magnetic><Button href={closing.cta.href} variant="dark" size="lg" track="closing_join">{closing.cta.label} <Arrow /></Button></Magnetic>
          <Button href={closing.secondary.href} variant="secondary" size="lg" track="closing_bootcamp">{closing.secondary.label}</Button>
        </div>
      </Container>
    </section>
  );
}
