import { guide } from "@content/guide";
import { Icon } from "@/components/ui/Icons";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LeadForm } from "@/components/forms/LeadForm";

/** Lead magnet: free PDF of prompts in exchange for an email. */
export function FreeGuide() {
  return (
    <section id="free-guide" className="border-y-2 border-ink bg-tint-amber py-16 sm:py-24" aria-labelledby="free-guide-title">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="min-w-0">
          <Eyebrow>{guide.eyebrow}</Eyebrow>
          <h2 id="free-guide-title" className="h-display mt-4 text-4xl sm:text-5xl">{guide.title}</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{guide.lead}</p>
          <ul className="mt-5 grid gap-2 font-semibold">
            {guide.points.map((p) => <li key={p} className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-md border-2 border-ink bg-mint"><Icon name="check" className="size-3.5" /></span>{p}</li>)}
          </ul>
          <div className="box mt-8 bg-surface p-5 sm:p-6"><LeadForm kind="guide" /></div>
        </div>
        <Reveal className="mx-auto w-full max-w-[250px] sm:max-w-[380px]">
          {/* PDF cover mock */}
          <div className="relative" aria-hidden>
            <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[var(--radius)] border-2 border-ink bg-mint" />
            <div className="box relative flex aspect-[1/1.3] -rotate-2 flex-col bg-surface p-5 sm:p-7">
              <span className="self-start rounded-full border-2 border-ink bg-tint-coral px-3 py-1 text-xs font-bold">{guide.pages}</span>
              <p className="h-display mt-6 text-[1.4rem] leading-[1.02] sm:text-[2.1rem]">10 AI prompts that can save you <span className="hl">an hour</span> a week</p>
              <div className="mt-auto grid gap-2">
                {["Inbox triage", "Meeting notes → actions", "Plan your week"].map((t, i) => <span key={t} className={`rounded-lg border-2 border-ink px-3 py-1.5 text-sm font-semibold ${["bg-tint-amber", "bg-tint-mint", "bg-tint-coral"][i]}`}>{t}</span>)}
              </div>
              <p className="mt-5 font-display text-sm font-extrabold">stepUp<span className="text-[#c43d1b]">with</span>AI</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
