"use client";
import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { howItWorks } from "@content/home";
import { Heading, Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const tones = ["bg-tint-coral", "bg-tint-amber", "bg-tint-mint"];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const len = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <Section id="how-it-works">
      <Heading eyebrow={howItWorks.eyebrow} title={howItWorks.title} center />
      <div ref={ref} className="relative mt-14">
        {/* Connecting line that draws on scroll (desktop: horizontal, mobile: vertical) */}
        <svg aria-hidden className="absolute left-[16%] right-[16%] top-11 hidden h-4 w-[68%] md:block" viewBox="0 0 100 4" preserveAspectRatio="none">
          <path d="M0 2H100" stroke="var(--ink)" strokeOpacity=".15" strokeWidth="2" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          <m.path d="M0 2H100" stroke="var(--coral)" strokeWidth="3" vectorEffect="non-scaling-stroke" style={{ pathLength: len }} />
        </svg>
        <svg aria-hidden className="absolute bottom-10 left-[2.15rem] top-10 w-4 md:hidden" viewBox="0 0 4 100" preserveAspectRatio="none">
          <path d="M2 0V100" stroke="var(--ink)" strokeOpacity=".15" strokeWidth="2" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          <m.path d="M2 0V100" stroke="var(--coral)" strokeWidth="3" vectorEffect="non-scaling-stroke" style={{ pathLength: len }} />
        </svg>
        <Stagger className="relative grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((s, i) => (
            <StaggerItem key={s.title} className="flex gap-4 md:flex-col md:items-center md:text-center">
              <span className={`relative z-10 grid size-[4.5rem] shrink-0 place-items-center rounded-full border-2 border-ink font-display text-3xl font-extrabold shadow-brut ${tones[i]}`}>{i + 1}</span>
              <div className="box lift w-full p-5">
                <h3 className="font-display text-2xl font-extrabold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
