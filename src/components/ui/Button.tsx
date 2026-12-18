import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "dark" | "mint";
const styles: Record<Variant, string> = {
  primary: "bg-amber text-ink",
  secondary: "bg-surface text-ink",
  dark: "bg-ink text-bg",
  mint: "bg-mint text-ink",
};
const sizes = { md: "min-h-12 px-5 text-[15px]", sm: "min-h-10 px-4 text-sm", lg: "min-h-14 px-7 text-base sm:text-lg" };

export const buttonClass = (variant: Variant = "primary", size: keyof typeof sizes = "md", extra = "") =>
  `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-2 border-ink font-semibold shadow-brut transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-brut-sm disabled:opacity-60 ${styles[variant]} ${sizes[size]} ${extra}`;

/** Link-or-button with the brand's pressable style. `track` adds a CTA-click analytics label. */
export function Button({
  href, children, variant = "primary", size = "md", className = "", track, ...rest
}: { href?: string; children: ReactNode; variant?: Variant; size?: keyof typeof sizes; className?: string; track?: string } & Omit<ComponentProps<"button">, "className">) {
  const cls = buttonClass(variant, size, className);
  const data = track ? { "data-track": track } : {};
  if (href) {
    const external = /^https?:/.test(href);
    return external ? (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...data}>{children}</a>
    ) : (
      <Link href={href} className={cls} {...data}>{children}</Link>
    );
  }
  return <button className={cls} {...data} {...rest}>{children}</button>;
}

export const Arrow = ({ className = "size-4" }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true"><path d="M4 10h11m-4-5 5 5-5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
