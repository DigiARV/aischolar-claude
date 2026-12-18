import type { Metadata } from "next";
import { bootcamp } from "@content/bootcamp";
import { site } from "@content/site";
import { Arrow, Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = { title: "You're registered", robots: { index: false } };

export default function ThankYou() {
  const group = site.whatsapp.bootcampGroup;
  return (
    <section className="bg-tint-mint pb-24 pt-36">
      <Container className="max-w-2xl text-center">
        <div className="mx-auto grid size-24 place-items-center rounded-full border-2 border-ink bg-mint shadow-brut">
          <svg viewBox="0 0 52 52" className="size-14" aria-hidden><path className="check-draw" d="M14 27l8 8 17-18" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h1 className="h-display mt-8 text-5xl sm:text-6xl">{bootcamp.thankYou.title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg">{bootcamp.thankYou.lead}</p>
        {group ? (
          <Button href={group} variant="dark" size="lg" className="mt-8" track="thankyou_whatsapp"><Icon name="whatsapp" className="size-5" />{bootcamp.thankYou.groupCta}</Button>
        ) : (
          <p className="box mx-auto mt-8 max-w-md bg-surface p-4 font-semibold">{bootcamp.thankYou.pendingGroup}</p>
        )}
        <p className="mt-10 text-muted">{bootcamp.thankYou.next}</p>
        <Button href="/master-class" variant="secondary" className="mt-4" track="thankyou_master">See the Master Class <Arrow /></Button>
      </Container>
    </section>
  );
}
