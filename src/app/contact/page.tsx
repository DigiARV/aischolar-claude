import { site } from "@content/site";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/ui/Icons";
import { Container, Heading } from "@/components/ui/Section";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata = pageMetadata({ title: "Contact", description: "Questions about stepUpwithAI programs, the free bootcamp or working together? Get in touch.", path: "/contact" });

export default function Contact() {
  return (
    <section className="pb-24 pt-32 sm:pt-40">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Heading as="h1" eyebrow="Contact" title="Let's talk" lead="Questions about a program, the bootcamp, or training for your team? Send a message and we'll reply by email." />
          <a href={`mailto:${site.contactEmail}`} className="box lift mt-8 inline-flex items-center gap-3 bg-tint-amber p-4 font-bold">
            <Icon name="mail" />{site.contactEmail}
          </a>
        </div>
        <div className="box bg-surface p-6 sm:p-8"><LeadForm kind="contact" /></div>
      </Container>
    </section>
  );
}
