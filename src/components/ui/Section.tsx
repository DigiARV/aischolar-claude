import type { ReactNode } from "react";

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export function Section({ id, children, className = "", tone }: { id?: string; children: ReactNode; className?: string; tone?: "amber" | "coral" | "mint" | "ink" }) {
  const bg = tone === "amber" ? "bg-tint-amber border-y-2 border-ink" : tone === "coral" ? "bg-tint-coral border-y-2 border-ink" : tone === "mint" ? "bg-tint-mint border-y-2 border-ink" : tone === "ink" ? "bg-ink text-bg" : "";
  return (
    <section id={id} className={`relative py-16 sm:py-24 ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export const Eyebrow = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center rounded-full border-2 border-ink bg-surface px-3 py-1 text-sm font-bold text-ink ${className}`}>{children}</span>
);

export function Heading({ eyebrow, title, lead, as: Tag = "h2", center, className = "" }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; as?: "h1" | "h2"; center?: boolean; className?: string }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <Tag className={`h-display ${Tag === "h1" ? "text-[2.75rem] sm:text-6xl lg:text-7xl" : "text-[2.15rem] sm:text-5xl lg:text-[3.4rem]"}`}>{title}</Tag>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

export const toneBg = { amber: "bg-tint-amber", coral: "bg-tint-coral", mint: "bg-tint-mint" } as const;
export const toneSolid = { amber: "bg-amber", coral: "bg-coral", mint: "bg-mint" } as const;
