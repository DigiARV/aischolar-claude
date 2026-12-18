"use client";
import { useEffect, useRef } from "react";

/** A soft amber glow that trails the mouse inside its parent. Desktop pointers only, transform-only. */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => { x += (tx - x) * 0.12; y += (ty - y) * 0.12; el.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`; raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { const r = parent.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; el.style.opacity = "1"; };
    parent.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { parent.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 size-[400px] rounded-full opacity-0 transition-opacity duration-500" style={{ background: "radial-gradient(circle, rgba(255,181,71,.35), transparent 65%)" }} />;
}
