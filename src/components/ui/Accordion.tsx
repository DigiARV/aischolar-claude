"use client";
import { useId, useState } from "react";
import { Icon } from "./Icons";

/** Accessible accordion: buttons with aria-expanded, smooth height via CSS grid rows, rotating chevron. */
export function Accordion({ items, level = 3 }: { items: { q: string; a: string }[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="grid gap-3">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={it.q} className={`box overflow-hidden ${on ? "bg-surface" : "bg-surface/80"}`}>
            <H>
              <button type="button" id={`${id}-b${i}`} aria-expanded={on} aria-controls={`${id}-p${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-lg font-bold tracking-tight sm:text-xl">
                {it.q}
                <span className={`grid size-9 shrink-0 place-items-center rounded-lg border-2 border-ink transition-[transform,background-color] duration-300 ${on ? "rotate-180 bg-amber" : "bg-bg"}`}><Icon name="chevron" className="size-5" /></span>
              </button>
            </H>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="acc-panel" data-open={on}>
              <div><p className="px-5 pb-5 leading-relaxed text-muted">{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
