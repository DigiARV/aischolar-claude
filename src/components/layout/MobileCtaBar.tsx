"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getProgram, miniPrograms } from "@content/programs";
import { inr } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppLink } from "./WhatsAppButton";

/** Pages where the bar would only get in the way (forms and legal text). */
const HIDDEN = ["/bootcamp", "/contact", "/privacy", "/terms", "/refund"];

/**
 * Phone-only bottom bar: one buy action + the free bootcamp (+ WhatsApp when a number is set).
 * Appears after the hero, hides again when the footer is on screen.
 */
export function MobileCtaBar() {
  const path = usePathname() || "/";
  const [show, setShow] = useState(false);

  useEffect(() => {
    let footerVisible = false;
    const update = () => setShow(window.scrollY > 560 && !footerVisible);
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver(([e]) => { footerVisible = e.isIntersecting; update(); });
    if (footer) io.observe(footer);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); io.disconnect(); };
  }, [path]);

  if (HIDDEN.some((h) => path === h || path.startsWith(h + "/"))) return null;

  // On a mini-program page, sell that program; everywhere else, the Master Class.
  const mini = miniPrograms.find((p) => path === `/${p.slug}`);
  const prog = mini ?? getProgram("master-class");
  const onProgramPage = path === `/${prog.slug}`;
  const href = onProgramPage ? "#pricing" : `/${prog.slug}#pricing`;
  const label = prog.priceInr ? `Join · ${inr(prog.priceInr)}` : "See the program";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-bg/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 sm:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      inert={!show}
      aria-label="Quick actions"
      role="region"
    >
      <div className="flex items-center gap-2">
        <Link href={href} className={buttonClass("primary", "md", "min-w-0 flex-1 px-3")} data-track={`sticky_${prog.id}`}>{label}</Link>
        <Link href="/bootcamp" className={buttonClass("secondary", "md", "min-w-0 flex-1 px-3")} data-track="sticky_bootcamp">Free bootcamp</Link>
        <WhatsAppLink compact />
      </div>
    </div>
  );
}
