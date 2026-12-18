"use client";
import { useRef } from "react";
import type { ProgramId } from "@content/programs";
import { checkoutUrl } from "@/lib/checkout";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { LeadForm } from "./LeadForm";

/**
 * Opens the program's checkout URL with `label`. With no URL configured it opens a waitlist form
 * and shows `waitlistLabel` instead, so the button never promises a purchase it can't make.
 */
export function CheckoutButton({ program, name, label = "Enroll now", waitlistLabel = "Join the waitlist", variant = "primary", size = "md", className = "" }: { program: ProgramId; name: string; label?: string; waitlistLabel?: string; variant?: "primary" | "secondary" | "dark" | "mint"; size?: "sm" | "md" | "lg"; className?: string }) {
  const url = checkoutUrl(program);
  const dialog = useRef<HTMLDialogElement>(null);
  const cls = buttonClass(variant, size, className);
  if (url) return <a href={url} className={cls} data-track={`checkout_${program}`} rel="noopener">{label}</a>;
  return (
    <>
      <button type="button" className={cls} data-track={`waitlist_open_${program}`} onClick={() => dialog.current?.showModal()}>{waitlistLabel}</button>
      <dialog ref={dialog} aria-labelledby={`wl-${program}`} className="box m-auto w-[min(560px,calc(100vw-2rem))] bg-bg p-0 backdrop:bg-ink/50" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-muted">Enrolment opens soon</p>
              <h2 id={`wl-${program}`} className="h-display mt-1 text-3xl">Join the {name} waitlist</h2>
            </div>
            <button type="button" aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-xl border-2 border-ink bg-surface" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          <p className="mb-5 text-muted">Payments aren&apos;t open yet. Leave your details and we&apos;ll email you the moment enrolment opens.</p>
          <LeadForm kind="waitlist" program={program} />
        </div>
      </dialog>
    </>
  );
}
