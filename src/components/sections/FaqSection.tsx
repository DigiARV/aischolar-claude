import { faqs } from "@content/faq";
import { faqTeaser } from "@content/home";
import { Arrow, Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Heading, Section } from "@/components/ui/Section";

export function FaqSection({ ids, title }: { ids?: string[]; title?: string }) {
  const items = ids ? faqs.filter((f) => ids.includes(f.id)) : faqs.filter((f) => f.home).slice(0, 6);
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Heading eyebrow={faqTeaser.eyebrow} title={title || faqTeaser.title} />
          <Button href="/faq" variant="secondary" className="mt-8" track="faq_all">{faqTeaser.cta} <Arrow /></Button>
        </div>
        <Accordion items={items} />
      </div>
    </Section>
  );
}
