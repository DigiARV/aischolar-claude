import { tools } from "@content/tools";
import { hero } from "@content/home";
import { ToolLogo } from "./ToolLogo";

const steps = [
  { cls: "left-0 bottom-0 bg-tint-coral", d: "0ms" },
  { cls: "left-[27%] bottom-[25%] bg-tint-amber", d: "120ms" },
  { cls: "left-[54%] bottom-[50%] bg-tint-mint", d: "240ms" },
];
const floats = [
  { t: tools[0], cls: "left-[2%] top-[10%] -rotate-6", delay: "0s" },
  { t: tools[1], cls: "left-[24%] top-[34%] rotate-3", delay: "-1.6s" },
  { t: tools[2], cls: "right-[1%] bottom-[16%] -rotate-3", delay: "-3.2s" },
];

/** Signature hero graphic: three rising steps, the learner climbing them, and orbiting tool logos. */
export function HeroStage() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" role="img" aria-label="Illustration: three steps rising from Learn live to Practise to Stay current, with AI tool logos around them">
      <div className="absolute inset-[8%] rounded-full border-2 border-dashed border-ink/20 motion-safe:animate-[spin_60s_linear_infinite]" aria-hidden />
      {steps.map((s, i) => (
        <div key={i} className={`step-in absolute flex h-[30%] w-[46%] flex-col justify-between rounded-[18px] border-2 border-ink p-3 shadow-brut sm:p-4 ${s.cls}`} style={{ animationDelay: s.d }} aria-hidden>
          <span className="text-xs font-semibold text-muted">Step {i + 1}</span>
          <span className="font-display text-lg font-extrabold tracking-tight sm:text-2xl">{hero.steps[i]}</span>
        </div>
      ))}
      {floats.map(({ t, cls, delay }) => (
        <div key={t.name} className={`absolute ${cls}`} aria-hidden>
          <div className="float" style={{ animationDelay: delay }}>
            <ToolLogo file={t.file} name={t.name} size={64} decorative className="shadow-brut" />
          </div>
        </div>
      ))}
      <div className="absolute left-[66%] top-[4%]" aria-hidden>
        <div className="hop grid size-16 place-items-center rounded-full border-2 border-ink bg-amber font-display text-base font-extrabold shadow-brut">You</div>
      </div>
    </div>
  );
}
