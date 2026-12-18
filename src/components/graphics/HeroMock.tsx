"use client";
import { useEffect, useRef, useState } from "react";
import { heroMock } from "@content/home";
import { tools } from "@content/tools";
import { ToolLogo } from "./ToolLogo";

/**
 * Hero product moment: an email arrives, AI drafts the reply, you send it.
 * Illustrative only (copy in content/home.ts → heroMock). Fixed heights so nothing shifts while it types.
 * Loops every ~12s; with reduced motion it shows the finished state and stays still.
 */
const PHASES = { thinking: 900, typeStart: 1900, sent: 1900 + 3400, restart: 12000 };

export function HeroMock() {
  const full = heroMock.reply;
  const [t, setT] = useState(0); // ms into the loop
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return; }
    let id = 0;
    let start = performance.now();
    const run = () => { if (!id) { start = performance.now(); id = window.setInterval(() => setT((performance.now() - start) % PHASES.restart), 50); } };
    const stop = () => { window.clearInterval(id); id = 0; };
    // only animate while the mock is on screen
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? run() : stop()));
    if (ref.current) io.observe(ref.current);
    return () => { stop(); io.disconnect(); };
  }, []);

  const now = still ? PHASES.restart - 1 : t;
  const typed = now < PHASES.typeStart ? 0 : Math.min(full.length, Math.round(((now - PHASES.typeStart) / (PHASES.sent - PHASES.typeStart)) * full.length));
  const thinking = now >= PHASES.thinking && now < PHASES.typeStart;
  const sent = now >= PHASES.sent;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[520px] pb-6 pt-4 sm:pt-8" role="img" aria-label={heroMock.alt}>
      {/* floating tool logos */}
      <div className="absolute -left-2 top-0 z-10 hidden -rotate-6 sm:block" aria-hidden><div className="float"><ToolLogo file={tools[0].file} name={tools[0].name} size={58} decorative className="shadow-brut" /></div></div>
      <div className="absolute -right-3 top-[38%] z-10 rotate-6" aria-hidden><div className="float [animation-delay:-2s]"><ToolLogo file={tools[1].file} name={tools[1].name} size={54} decorative className="shadow-brut" /></div></div>
      <div className="absolute -bottom-1 left-6 z-10 hidden -rotate-3 sm:block" aria-hidden><div className="float [animation-delay:-3.5s]"><ToolLogo file={tools[2].file} name={tools[2].name} size={50} decorative className="shadow-brut" /></div></div>

      <div className="box relative overflow-hidden bg-surface" aria-hidden>
        {/* window bar */}
        <div className="flex items-center gap-2 border-b-2 border-ink bg-tint-amber px-4 py-2.5">
          <span className="size-3 rounded-full border-2 border-ink bg-coral" /><span className="size-3 rounded-full border-2 border-ink bg-amber" /><span className="size-3 rounded-full border-2 border-ink bg-mint" />
          <span className="ml-2 text-sm font-bold">{heroMock.window}</span>
        </div>
        {/* incoming email */}
        <div className="border-b-2 border-dashed border-ink/25 p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-tint-mint text-sm font-extrabold">{heroMock.fromInitials}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{heroMock.from}</p>
              <p className="truncate text-xs text-muted">{heroMock.subject}</p>
            </div>
            <span className="text-xs font-semibold text-muted">{heroMock.time}</span>
          </div>
          <p className="mt-3 text-[15px] leading-snug">{heroMock.message}</p>
        </div>
        {/* AI draft */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-tint-coral px-2.5 py-0.5 text-xs font-extrabold">
              <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden><path d="M8 1l1.8 4.6L14.5 7 9.8 8.6 8 13.5 6.2 8.6 1.5 7l4.7-1.4z" fill="currentColor" /></svg>
              {heroMock.draftLabel}
            </span>
            <span className={`text-xs font-bold text-muted transition-opacity ${thinking ? "opacity-100" : "opacity-0"}`}>{heroMock.thinking}</span>
          </div>
          <p className="mt-3 h-[8rem] text-[15px] leading-snug sm:h-[5.5rem]">
            {full.slice(0, typed)}
            {typed > 0 && typed < full.length && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-ink" />}
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <span className="rounded-xl border-2 border-ink bg-surface px-3 py-1.5 text-sm font-semibold">{heroMock.edit}</span>
            <span className={`rounded-xl border-2 border-ink px-3 py-1.5 text-sm font-bold shadow-brut-sm transition-colors ${sent ? "bg-mint" : "bg-amber"}`}>{sent ? heroMock.sentLabel : heroMock.send}</span>
          </div>
        </div>
      </div>

      {/* result sticker */}
      <div className={`absolute -bottom-1 left-4 z-20 sm:left-auto sm:right-4 rotate-[-4deg] rounded-full border-2 border-ink bg-amber px-4 py-2 font-display text-base font-extrabold shadow-brut transition-all duration-300 ${sent ? "scale-100 opacity-100" : "scale-75 opacity-0"}`} aria-hidden>
        {heroMock.sticker}
      </div>
    </div>
  );
}
