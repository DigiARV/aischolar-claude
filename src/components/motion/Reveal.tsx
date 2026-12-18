"use client";
import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Fade and rise when scrolled into view (transform + opacity only). */
export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -80px 0px" }} transition={{ duration: 0.6, ease, delay }}>
      {children}
    </m.div>
  );
}

const parent: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const child: Variants = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } };

/** Staggered grid: wrap items in <StaggerItem>. */
export const Stagger = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <m.div className={className} variants={parent} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -60px 0px" }}>{children}</m.div>
);
export const StaggerItem = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <m.div className={className} variants={child}>{children}</m.div>
);
