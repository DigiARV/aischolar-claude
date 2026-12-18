"use client";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Moves decorative content slower/faster than the page. Decorative use only. */
export function Parallax({ children, speed = 60, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <m.div ref={ref} aria-hidden className={className} style={{ y }}>{children}</m.div>;
}
