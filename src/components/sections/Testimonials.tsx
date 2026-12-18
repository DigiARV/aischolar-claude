import { testimonials, testimonialsIntro, type Testimonial } from "@content/testimonials";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tones = ["bg-tint-amber", "bg-tint-mint", "bg-tint-coral"];

/** Renders only real, consented testimonials. With none, renders nothing at all. */
export function Testimonials({ program }: { program?: Testimonial["program"] }) {
  const list = testimonials.filter((t) => t.consent && (!program || t.program === program));
  if (!list.length) return null;
  return (
    <Section id="testimonials">
      <Heading eyebrow={testimonialsIntro.eyebrow} title={testimonialsIntro.title} />
      <Stagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((t, i) => (
          <StaggerItem key={t.name + i}>
            <figure className={`box flex h-full flex-col p-6 ${tones[i % 3]}`}>
              <blockquote className="flex-1 text-lg font-medium leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {t.photo
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={t.photo} alt="" width={44} height={44} className="size-11 rounded-full border-2 border-ink object-cover" />
                  : <span aria-hidden className="grid size-11 place-items-center rounded-full border-2 border-ink bg-surface font-display font-extrabold">{t.name[0]}</span>}
                <span><span className="block font-bold">{t.name}</span><span className="text-sm text-muted">{t.role}</span></span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
