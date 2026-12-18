"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@content/site";
import { getProgram } from "@content/programs";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icons";
import { Logo } from "./Logo";

const minis = nav.miniPrograms.items.map((id) => getProgram(id));

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Close menus on navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) { setPrevPath(pathname); setOpen(false); setMenu(false); }

  useEffect(() => {
    if (!menu) return;
    const close = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenu(false); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", esc); };
  }, [menu]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const sheet = sheetRef.current;
    sheet?.querySelector<HTMLElement>("a,button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (e.key === "Tab" && sheet) {
        const f = [...sheet.querySelectorAll<HTMLElement>("a,button")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", key); };
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const link = (href: string) => `rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors hover:bg-tint-amber ${active(href) ? "bg-tint-amber" : ""}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-[18px] border-2 px-3 py-2.5 backdrop-blur-md transition-[transform,background-color,border-color,box-shadow] duration-300 sm:px-4 ${
          scrolled ? "-translate-y-1 scale-[0.985] border-ink bg-bg/90 shadow-brut" : "border-transparent bg-bg/60"
        }`}
      >
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <Link href="/master-class" className={link("/master-class")}>Master Class</Link>
          <div ref={menuRef} className="relative">
            <button type="button" className={`${link("/__mini")} inline-flex items-center gap-1`} aria-expanded={menu} aria-controls="mini-menu" onClick={() => setMenu((v) => !v)}>
              {nav.miniPrograms.label}
              <Icon name="chevron" className={`size-4 transition-transform ${menu ? "rotate-180" : ""}`} />
            </button>
            <div id="mini-menu" hidden={!menu} className="box absolute left-0 top-full mt-3 w-80 p-2">
              {minis.map((p) => (
                <Link key={p.id} href={`/${p.slug}`} className="block rounded-xl p-3 hover:bg-tint-amber">
                  <span className="block font-display text-lg font-bold">{p.name}</span>
                  <span className="block text-sm text-muted">{p.hook}</span>
                </Link>
              ))}
            </div>
          </div>
          {nav.primary.filter((l) => l.href !== "/master-class").map((l) => (
            <Link key={l.href} href={l.href} className={link(l.href)}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><Link href={nav.cta.href} data-track="nav_join" className={buttonClass("primary", "sm")}>{nav.cta.label}</Link></span>
          <button ref={toggleRef} type="button" className="grid size-11 place-items-center rounded-xl border-2 border-ink bg-surface shadow-brut-sm lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" ref={sheetRef} hidden={!open} className="box mx-auto mt-3 max-h-[calc(100dvh-6rem)] max-w-[1200px] overflow-y-auto p-3 lg:hidden">
        <nav aria-label="Mobile" className="grid gap-1">
          <Link href="/master-class" className={link("/master-class")}>Master Class</Link>
          <p className="px-3 pt-3 text-xs font-bold uppercase tracking-wider text-muted">{nav.miniPrograms.label}</p>
          {minis.map((p) => <Link key={p.id} href={`/${p.slug}`} className={link(`/${p.slug}`)}>{p.name}</Link>)}
          <div className="my-2 border-t-2 border-dashed border-ink/20" />
          {nav.primary.filter((l) => l.href !== "/master-class").map((l) => <Link key={l.href} href={l.href} className={link(l.href)}>{l.label}</Link>)}
          <Link href={nav.cta.href} data-track="nav_join_mobile" className={buttonClass("primary", "md", "mt-3")}>{nav.cta.label}</Link>
        </nav>
      </div>
    </header>
  );
}
