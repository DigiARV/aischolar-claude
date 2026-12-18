"use client";
import { m } from "framer-motion";
import { useEffect, type ReactNode } from "react";

// The first page renders without a fade so the hero paints fast. After the app has
// mounted once, each route change (template remount) fades the new page in.
let mounted = false;
export function PageFade({ children }: { children: ReactNode }) {
  const initial = mounted ? { opacity: 0, y: 8 } : false;
  useEffect(() => { mounted = true; }, []);
  return <m.div initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}>{children}</m.div>;
}
