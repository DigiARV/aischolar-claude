"use client";
import { useEffect, useState } from "react";
import { tools, useCases } from "@content/tools";
import { shelf } from "@content/home";
import { Container, Eyebrow } from "@/components/ui/Section";
import { ToolLogo } from "./ToolLogo";

/** One calm logo shelf (pauses on hover) plus a rotating "With AI you can …" line. */
export function ToolShelf() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setOut(true);
      setTimeout(() => { setI((v) => (v + 1) % useCases.length); setOut(false); }, 250);
    }, 2300);
    return () => clearInterval(t);
  }, []);
  return (
    <section aria-label="Tools you'll learn" className="pb-6 pt-2">
      <Container>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Eyebrow>{shelf.eyebrow}</Eyebrow>
          <p className="font-display text-lg font-bold tracking-tight sm:text-2xl">
            {shelf.lead}{" "}
            <span aria-live="off" className={`inline-block rounded-[10px] border-2 border-ink bg-tint-coral px-2.5 py-0.5 shadow-brut-sm transition-[opacity,transform] duration-200 ${out ? "translate-y-1.5 opacity-0" : ""}`}>{useCases[i]}</span>
          </p>
        </div>
        <div className="marquee-wrap box overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]">
          <ul className="marquee gap-4 pr-4" style={{ ["--dur" as string]: "45s" }}>
            {[...tools, ...tools].map((t, k) => (
              <li key={k} aria-hidden={k >= tools.length}>
                <ToolLogo file={t.file} name={t.name} decorative={k >= tools.length} className="bg-bg" />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
