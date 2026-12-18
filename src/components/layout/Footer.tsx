import Link from "next/link";
import { footer, site } from "@content/site";
import { Icon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Section";
import { Logo } from "./Logo";

export function Footer() {
  const socials = site.socials.filter((s) => s.url);
  return (
    <footer className="border-t-2 border-ink bg-ink text-bg">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-bg/75">{footer.blurb}</p>
          <a href={`mailto:${site.contactEmail}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-amber decoration-2 underline-offset-4">
            <Icon name="mail" className="size-5" />{site.contactEmail}
          </a>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-xl border-2 border-bg/40 hover:border-amber hover:text-amber"><Icon name={s.icon} className="size-5" /></a></li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footer.columns.map((c) => (
            <div key={c.title}>
              <h2 className="font-display text-lg font-bold text-amber">{c.title}</h2>
              <ul className="mt-2 grid">
                {c.links.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 min-w-11 items-center text-bg/80 hover:text-bg hover:underline">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-bg/15 py-6 text-sm text-bg/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="max-w-xl sm:text-right">{footer.note}</p>
      </Container>
    </footer>
  );
}
