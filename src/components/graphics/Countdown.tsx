"use client";
import { useEffect, useState } from "react";

/** Live countdown to a REAL date from config. Renders nothing if the date is missing or past. */
export function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null || Number.isNaN(target) || target <= now) return null;
  const s = Math.floor((target - now) / 1000);
  const parts = [["days", Math.floor(s / 86400)], ["hrs", Math.floor((s % 86400) / 3600)], ["min", Math.floor((s % 3600) / 60)], ["sec", s % 60]] as const;
  return (
    <div className="flex gap-2" role="timer" aria-label="Time until the bootcamp starts">
      {parts.map(([l, v]) => (
        <div key={l} className="box grid min-w-16 place-items-center px-2 py-2">
          <span className="font-display text-2xl font-extrabold tabular-nums">{String(v).padStart(2, "0")}</span>
          <span className="text-xs font-semibold text-muted">{l}</span>
        </div>
      ))}
    </div>
  );
}
