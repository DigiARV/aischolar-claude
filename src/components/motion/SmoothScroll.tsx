"use client";
import { useEffect } from "react";

/** Lenis smooth scrolling, loaded lazily and skipped when the user prefers reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let destroy = () => {};
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ duration: 1.1, anchors: { offset: -90 }, autoRaf: false });
      const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      destroy = () => { cancelAnimationFrame(raf); lenis.destroy(); };
    });
    return () => destroy();
  }, []);
  return null;
}
