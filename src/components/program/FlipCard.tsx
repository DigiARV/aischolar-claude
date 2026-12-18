"use client";
import { useState } from "react";
import { founders } from "@content/founders";
import { Icon } from "@/components/ui/Icons";

type Founder = (typeof founders)[number];
const initials = (n: string) => n.replace(/\[|\]/g, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

/** Founder card. Flips with its "More about" button (keyboard and touch), and on hover with a mouse. */
export function FlipCard({ f }: { f: Founder }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flip h-full" data-flipped={flipped}>
      <div className="flip-inner h-full min-h-[25rem]">
        <div className="flip-face box flex h-full flex-col bg-surface p-6" inert={flipped}>
          <div className="flex items-center gap-4">
            {f.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={f.photo} alt="" width={80} height={80} className="size-20 rounded-2xl border-2 border-ink object-cover" />
            ) : (
              <span className="grid size-20 place-items-center rounded-2xl border-2 border-ink bg-amber font-display text-3xl font-extrabold" aria-hidden>{initials(f.name)}</span>
            )}
            <div>
              <p className="font-display text-2xl font-extrabold leading-tight">{f.name}</p>
              <p className="text-sm font-semibold">{f.role}</p>
              {"credentials" in f && f.credentials && <p className="mt-1 inline-flex rounded-full border-2 border-ink bg-tint-mint px-2 py-0.5 text-xs font-bold">{f.credentials}</p>}
            </div>
          </div>
          <p className="mt-5 text-lg">{f.front}</p>
          {"companies" in f && f.companies.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-bold text-muted">Worked with</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {f.companies.map((c) => <li key={c} className="rounded-lg border-2 border-ink bg-bg px-2.5 py-1 text-sm font-bold">{c}</li>)}
              </ul>
            </div>
          )}
          <button type="button" onClick={() => setFlipped(true)} className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-5 text-sm font-bold underline underline-offset-4">More about {f.name.split(" ")[0]} <Icon name="refund" className="size-4" /></button>
        </div>
        <div className="flip-face flip-back box flex flex-col bg-tint-amber p-6" inert={!flipped}>
          <p className="font-display text-2xl font-extrabold">{f.name}</p>
          <p className="mt-4 text-lg leading-relaxed">{f.back}</p>
          <button type="button" onClick={() => setFlipped(false)} className="mt-auto inline-flex min-h-11 items-center self-start pt-5 text-sm font-bold underline underline-offset-4">Back</button>
        </div>
      </div>
    </div>
  );
}
