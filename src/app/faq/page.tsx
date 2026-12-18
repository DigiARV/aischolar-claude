import { faqs } from "@content/faq";
import { faqJsonLd, jsonLd, pageMetadata } from "@/lib/seo";
import { Accordion } from "@/components/ui/Accordion";
import { Container, Heading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export const metadata = pageMetadata({ title: "FAQ", description: "Answers about stepUpwithAI programs: coding, recordings, refunds, certificates, schedules and the free bootcamp.", path: "/faq" });

export default function FaqPage() {
  return (
    <section className="pb-24 pt-32 sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(faqs))} />
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Heading as="h1" eyebrow="FAQ" title="Questions, answered" lead="Can't find yours? We reply to every message." />
          <Button href="/contact" variant="secondary" className="mt-8">Ask us a question</Button>
        </div>
        <Accordion items={faqs} level={2} />
      </Container>
    </section>
  );
}
