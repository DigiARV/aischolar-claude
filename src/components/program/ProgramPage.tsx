import { Builds } from "@/components/sections/Builds";
import { Testimonials } from "@/components/sections/Testimonials";
import { getProgram, type ProgramId } from "@content/programs";
import { faqs } from "@content/faq";
import { courseJsonLd, jsonLd } from "@/lib/seo";
import { inr, usd } from "@/lib/format";
import { Icon } from "@/components/ui/Icons";
import { Container, Eyebrow, Heading, Section, toneBg, toneSolid } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CheckoutButton } from "@/components/forms/CheckoutButton";
import { Pricing } from "@/components/sections/Pricing";
import { StayCurrent } from "@/components/sections/StayCurrent";
import { LiveSessions } from "@/components/sections/LiveSessions";
import { MiniPrograms } from "@/components/sections/MiniPrograms";
import { ClosingBanner } from "@/components/sections/ClosingBanner";
import { BootcampBanner } from "@/components/sections/BootcampBanner";

/** One template for the Master Class and the three mini programs. All copy comes from /content/programs.ts. */
export function ProgramPage({ id }: { id: ProgramId }) {
  const p = getProgram(id);
  const isMaster = id === "master-class";
  const qs = faqs.filter((f) => p.faqIds.includes(f.id));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(courseJsonLd(p))} />
      <section className={`relative overflow-hidden border-b-2 border-ink pb-16 pt-32 sm:pt-40 ${toneBg[p.tone]}`}>
        <div aria-hidden className="blob -right-32 -top-20 size-[28rem] opacity-80" style={{ background: "radial-gradient(circle, var(--surface), transparent 65%)" }} />
        <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0">
            <Eyebrow>{p.badge}</Eyebrow>
            <h1 className="h-display mt-5 text-[2.6rem] sm:text-6xl">{p.heroTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">{p.heroLead}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[p.duration, ...p.format].map((f) => <li key={f} className="rounded-full border-2 border-ink bg-surface px-3 py-1 text-sm font-semibold">{f}</li>)}
            </ul>
          </div>
          <Reveal>
            <div className="box bg-surface p-6">
              <p className="text-sm font-bold text-muted">{p.name}</p>
              <div className="mt-2 flex flex-wrap items-end gap-3">
                {p.showOriginalPrice && p.originalPriceInr && <s className="font-display text-xl font-bold text-muted decoration-coral decoration-[3px]">{inr(p.originalPriceInr)}</s>}
                <span className="font-display text-5xl font-extrabold">{p.priceInr ? inr(p.priceInr) : "Free"}</span>
                {p.priceUsd && <span className="pb-1.5 font-semibold text-muted">{usd(p.priceUsd)}</span>}
              </div>
              {isMaster && <p className="mt-1 text-sm text-muted">Intro price · 7-day refund</p>}
              <CheckoutButton program={p.id} name={p.name} label={isMaster ? "Join the Master Class" : "Enroll now"} size="lg" className="mt-5 w-full" />
              <p className="mt-3 text-center text-sm text-muted">Questions? <a className="tap underline" href="/contact">Talk to us</a></p>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Outcomes" title="What you'll be able to do" />
            <Stagger className="mt-8 grid gap-3">
              {p.outcomes.map((o) => (
                <StaggerItem key={o}><p className="box flex items-start gap-3 p-4 font-semibold"><span className={`grid size-7 shrink-0 place-items-center rounded-lg border-2 border-ink ${toneSolid[p.tone]}`}><Icon name="check" className="size-4" /></span>{o}</p></StaggerItem>
              ))}
            </Stagger>
          </div>
          <div>
            <Heading eyebrow="Who it's for" title="Made for you if you're…" />
            <Stagger className="mt-8 grid gap-3">
              {p.audience.map((a) => <StaggerItem key={a}><p className={`box p-4 font-semibold ${toneBg[p.tone]}`}>{a}</p></StaggerItem>)}
            </Stagger>
          </div>
        </div>
      </Section>

      <Section tone={isMaster ? undefined : "amber"} className={isMaster ? "border-t-2 border-ink" : ""}>
        <Heading eyebrow="Curriculum" title={isMaster ? "Six months, one skill a month" : `${p.duration}, step by step`} />
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.curriculum.map((c, i) => {
            const [when, what] = c.title.split(" · ");
            return (
              <StaggerItem key={c.title}>
                <article className="box lift relative h-full overflow-hidden p-6">
                  <span aria-hidden className="absolute -right-2 -top-5 font-display text-[6.5rem] font-extrabold leading-none text-ink/[0.07]">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`inline-flex rounded-full border-2 border-ink px-3 py-0.5 text-sm font-bold ${toneBg[p.tone]}`}>{when}</span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">{what}</h3>
                  <ul className="mt-3 grid gap-1.5 text-muted">{c.points.map((pt) => <li key={pt} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-coral" />{pt}</li>)}</ul>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
        {p.curriculumNote && <p className="mt-6 text-sm text-muted">{p.curriculumNote}</p>}
      </Section>

      {isMaster ? (
        <>
          <Builds />
          <Testimonials program="master-class" />
          <StayCurrent />
          <LiveSessions />
          <Pricing />
        </>
      ) : (
        <Section id="pricing">
          <div className="box mx-auto grid max-w-3xl gap-8 bg-surface p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <h2 className="h-display text-3xl sm:text-4xl">{p.name}</h2>
              <ul className="mt-4 grid gap-2">{p.inclusions.map((x) => <li key={x} className="flex gap-3 font-medium"><Icon name="check" className="size-5 shrink-0" />{x}</li>)}</ul>
            </div>
            <div className="text-center">
              <p className="font-display text-5xl font-extrabold">{p.priceInr ? inr(p.priceInr) : "Free"}</p>
              {p.priceUsd && <p className="font-semibold text-muted">{usd(p.priceUsd)} outside India</p>}
              <CheckoutButton program={p.id} name={p.name} label="Enroll now" size="lg" className="mt-4 w-full" />
            </div>
          </div>
        </Section>
      )}

      {qs.length > 0 && (
        <Section tone="mint">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Heading eyebrow="FAQ" title="Questions about this program" />
            <Accordion items={qs} />
          </div>
        </Section>
      )}

      {isMaster ? <MiniPrograms /> : <><MiniPrograms exclude={p.id} /><BootcampBanner /></>}
      <ClosingBanner />
    </>
  );
}
