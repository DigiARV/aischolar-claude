"use client";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { bootcamp, byDate } from "@content/bootcamp";
import { site } from "@content/site";
import { guide } from "@content/guide";
import { track } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";

type Kind = "bootcamp" | "waitlist" | "contact" | "guide";
const copy: Record<Kind, { cta: string; consent: string; done: string }> = {
  bootcamp: { cta: byDate(bootcamp.form.cta, bootcamp.form.ctaNoDate), consent: byDate(bootcamp.form.consent, bootcamp.form.consentNoDate), done: "" },
  waitlist: { cta: "Join the waitlist", consent: "I agree to be emailed when enrolment opens.", done: "You're on the waitlist. We'll email you as soon as enrolment opens." },
  contact: { cta: "Send message", consent: "I agree to be contacted about my message.", done: "Thanks! We've got your message and will reply by email." },
  guide: { cta: guide.cta, consent: guide.consent, done: guide.done },
};

const field = "mt-1.5 block w-full rounded-xl border-2 border-ink bg-surface px-4 py-3 text-base outline-none transition-shadow focus:shadow-brut-sm aria-[invalid=true]:border-coral";

export function LeadForm({ kind, program, source }: { kind: Kind; program?: string; source?: string }) {
  const id = useId();
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "not_configured" | "error">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const body = { ...data, kind, program, source: source || (typeof location !== "undefined" ? location.pathname : ""), consent: data.consent === "on" };
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        track(kind === "bootcamp" ? "bootcamp_signup" : kind === "waitlist" ? "waitlist_signup" : kind === "guide" ? "guide_signup" : "contact_submit", { program: program || "", role: String(data.role || "") });
        if (kind === "bootcamp") { router.push("/bootcamp/thank-you"); return; }
        setStatus("done");
        return;
      }
      if (res.status === 422 && json.fields) { setErrors(json.fields); setStatus("idle"); return; }
      setStatus(json.error === "not_configured" ? "not_configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <div role="status" className="box flex items-start gap-3 bg-tint-mint p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-mint"><Icon name="check" className="size-5" /></span>
        <div>
          <p className="font-semibold">{copy[kind].done}</p>
          {kind === "guide" && <GuideDownload />}
        </div>
      </div>
    );

  const err = (k: string) => errors[k] && <p id={`${id}-${k}-e`} className="mt-1 text-sm font-semibold text-[#b42318]">{errors[k]}</p>;
  const a = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${id}-${k}-e` : undefined });

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-semibold">Name<input name="name" autoComplete="name" required className={field} {...a("name")} />{err("name")}</label>
        <label className="font-semibold">Email<input name="email" type="email" autoComplete="email" required className={field} {...a("email")} />{err("email")}</label>
      </div>
      {kind === "bootcamp" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="font-semibold">WhatsApp number<input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required className={field} {...a("whatsapp")} />{err("whatsapp")}</label>
          <label className="font-semibold">I am a…
            <select name="role" required defaultValue="" className={field} {...a("role")}>
              <option value="" disabled>Choose one</option>
              {bootcamp.roles.map((r) => <option key={r}>{r}</option>)}
            </select>{err("role")}
          </label>
        </div>
      )}
      {kind === "contact" && <label className="font-semibold">Message<textarea name="message" rows={5} required className={field} {...a("message")} />{err("message")}</label>}
      <div aria-hidden className="absolute -left-[9999px]"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-3 text-sm">
        <input name="consent" type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[var(--coral)]" {...a("consent")} />
        <span>{copy[kind].consent} See our <a href="/privacy" className="tap font-semibold underline">privacy policy</a>.</span>
      </label>
      {err("consent")}
      <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "w-full sm:w-auto")}>
        {status === "sending" ? "Sending…" : copy[kind].cta}
      </button>
      <div aria-live="polite">
        {status === "not_configured" && (
          <p className="rounded-xl border-2 border-dashed border-ink bg-tint-amber p-3 text-sm font-semibold">
            Sign-ups aren&apos;t connected yet, so nothing was saved. Please email us at <a className="tap underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
            {kind === "guide" && <> You can still download the guide below.</>}
          </p>
        )}
        {status === "not_configured" && kind === "guide" && <GuideDownload />}
        {status === "error" && <p className="text-sm font-semibold text-[#b42318]">Something went wrong. Please try again, or email {site.contactEmail}.</p>}
      </div>
    </form>
  );
}

/** Direct download for the free guide (shown after sign-up). */
function GuideDownload() {
  return (
    <a href={guide.file} download className={buttonClass("dark", "md", "mt-3")} data-track="guide_download">
      <Icon name="download" className="size-5" />{guide.downloadLabel}
    </a>
  );
}
