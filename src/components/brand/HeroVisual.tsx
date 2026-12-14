"use client";

import { useState } from "react";
import { Laptop } from "./Laptop";
import { Screen, screenLabels, type ScreenView } from "./Screens";

const views: ScreenView[] = ["workday", "marketing", "content", "ads", "automation", "growth"];

/** Hero: a laptop whose screen switches between the kinds of work the courses cover. Illustrative, generic UI. */
export function HeroVisual() {
  const [view, setView] = useState<ScreenView>("workday");
  return (
    <figure className="mx-auto w-full max-w-[36rem]">
      <div className="relative rounded-[2rem] border border-line bg-gradient-to-br from-lav via-white to-peach p-3 sm:p-5">
        <svg viewBox="10 4 380 244" className="w-full" role="img" aria-label={screenLabels[view].alt}>
          <Laptop><Screen view={view} /></Laptop>
        </svg>
        <div role="group" aria-label="Choose a screen to preview" className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
          {views.map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${view === v ? "border-ink bg-ink text-white" : "border-line bg-white text-ink/80 hover:border-ink/40"}`}>
              {screenLabels[v].tab}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-body/70">Illustrative screens, not real software. Pick one to preview the kind of work you will practise.</figcaption>
    </figure>
  );
}
