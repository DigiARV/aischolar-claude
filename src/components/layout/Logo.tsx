import Link from "next/link";
import { site } from "@content/site";

export const LogoMark = ({ className = "size-9" }: { className?: string }) => (
  <span className={`grid place-items-center rounded-[11px] border-2 border-ink bg-amber shadow-brut-sm ${className}`} aria-hidden>
    <svg viewBox="0 0 20 20" className="size-[60%]"><path d="M2.5 16.5h5v-5h4.5V6.5h5.5" fill="none" stroke="#1c1917" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
);

export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link href="/" className="inline-flex min-h-11 items-center gap-2.5" aria-label={`${site.name} home`}>
    <LogoMark />
    <span className={`font-display text-xl font-extrabold tracking-tight ${light ? "text-bg" : "text-ink"}`}>
      stepUp<span className={light ? "text-coral" : "text-[#c43d1b]"}>with</span>AI
    </span>
  </Link>
);
