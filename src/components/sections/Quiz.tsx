"use client";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useRef, useState } from "react";
import { quiz, quizResults } from "@content/quiz";
import { quizIntro } from "@content/home";
import { getProgram, type ProgramId } from "@content/programs";
import { inr } from "@/lib/format";
import { track } from "@/lib/analytics";
import { Arrow, buttonClass } from "@/components/ui/Button";
import { Heading, Section } from "@/components/ui/Section";

type Outcome = keyof typeof quizResults;

/** Highest total score wins; ties go to the Master Class. */
function bestFor(picks: number[]): Outcome {
  const score: Partial<Record<Outcome, number>> = {};
  picks.forEach((a, q) => Object.entries(quiz[q].answers[a].score).forEach(([k, v]) => (score[k as Outcome] = (score[k as Outcome] || 0) + (v || 0))));
  let best: Outcome = "master-class";
  for (const k of Object.keys(score) as Outcome[]) if ((score[k] || 0) > (score[best] || 0)) best = k;
  return best;
}

export function Quiz() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const done = step >= quiz.length;

  const result: Outcome | null = done ? bestFor(picks) : null;

  const choose = (a: number) => {
    const next = [...picks.slice(0, step), a];
    setPicks(next);
    setStep(step + 1);
    if (step + 1 === quiz.length) track("quiz_complete", { result: bestFor(next) });
    requestAnimationFrame(() => card.current?.querySelector<HTMLElement>("[data-focus]")?.focus());
  };
  const restart = () => { setStep(0); setPicks([]); };
  const progress = Math.min(step, quiz.length) / quiz.length;
  const p = result ? getProgram(result as ProgramId) : null;

  return (
    <Section id="quiz">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Heading eyebrow={quizIntro.eyebrow} title={quizIntro.title} lead={quizIntro.lead} />
        <div ref={card} className="box bg-tint-amber p-5 sm:p-7">
          <div className="flex items-center justify-between text-sm font-bold">
            <span>{done ? "Your result" : `Question ${step + 1} of ${quiz.length}`}</span>
            {step > 0 && <button type="button" onClick={restart} className="inline-flex min-h-11 items-center underline underline-offset-4">Start over</button>}
          </div>
          <div className="mt-3 h-3.5 overflow-hidden rounded-full border-2 border-ink bg-surface" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={quiz.length} aria-valuenow={Math.min(step, quiz.length)}>
            <m.div className="h-full origin-left bg-coral" initial={false} animate={{ scaleX: progress || 0.02 }} transition={{ type: "spring", stiffness: 140, damping: 20 }} />
          </div>
          <div className="relative mt-6 min-h-[340px]">
            <AnimatePresence mode="wait" initial={false}>
              {!done ? (
                <m.fieldset key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="grid gap-3">
                  <legend data-focus tabIndex={-1} className="mb-4 font-display text-2xl font-extrabold leading-tight tracking-tight outline-none sm:text-[1.75rem]">{quiz[step].q}</legend>
                  {quiz[step].answers.map((a, i) => (
                    <button key={a.label} type="button" onClick={() => choose(i)} aria-pressed={picks[step] === i}
                      className="min-h-[52px] rounded-[14px] border-2 border-ink bg-surface px-4 py-3 text-left font-semibold shadow-[3px_3px_0_var(--ink)] transition-[transform,box-shadow,background-color] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-tint-mint hover:shadow-[5px_5px_0_var(--ink)]">
                      {a.label}
                    </button>
                  ))}
                </m.fieldset>
              ) : (
                p && result && (
                  <m.div key="result" initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 180, damping: 18 }} className="box bg-surface p-6">
                    <p data-focus tabIndex={-1} className="text-sm font-bold text-muted outline-none">We recommend</p>
                    <h3 className="h-display mt-1 text-4xl">{quizResults[result].title}</h3>
                    <p className="mt-3 text-lg">{quizResults[result].why}</p>
                    <p className="mt-4 font-semibold">{p.duration} · {p.priceInr ? inr(p.priceInr) : "Free"}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link href={`/${p.slug}`} className={buttonClass("primary")} data-track={`quiz_result_${p.id}`}>See {p.name} <Arrow /></Link>
                      <Link href="/bootcamp" className={buttonClass("secondary")}>Try the free bootcamp first</Link>
                    </div>
                  </m.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
