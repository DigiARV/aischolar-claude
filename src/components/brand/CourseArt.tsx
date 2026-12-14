import type { CategoryId } from "@/data/categories";
import { getCategory } from "@/data/categories";
import { Laptop } from "./Laptop";
import { Screen, screenLabels, type ScreenView } from "./Screens";

const viewFor: Record<CategoryId, ScreenView> = {
  ai: "workday", marketing: "marketing", business: "growth", content: "content",
  performance: "ads", automation: "automation", ecommerce: "growth", career: "workday",
};
const bgFor: Record<CategoryId, [string, string]> = {
  ai: ["#efebff", "#dcd3ff"], marketing: ["#ffeee8", "#ffd9cd"], business: ["#fff3dc", "#ffe3ad"], content: ["#ffe9f0", "#ffd0e0"],
  performance: ["#e5f4ff", "#c9e6fb"], automation: ["#e2f8f1", "#c3eedf"], ecommerce: ["#fff3dc", "#ffe3ad"], career: ["#efebff", "#dcd3ff"],
};

/** Representational illustration: a stylised laptop showing the kind of screen each course is about. Generic UI, no real brands. */
export function CourseArt({ category, seed = 0, className = "" }: { category: CategoryId; seed?: number; className?: string }) {
  const view = viewFor[category];
  const [a, b] = bgFor[category];
  const gid = `bg-${category}-${seed}`;
  const { accent } = getCategory(category);
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={screenLabels[view].alt}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="250" fill={`url(#${gid})`} />
      <circle cx="350" cy="40" r="60" fill={accent} fillOpacity=".12" />
      <g transform="translate(0 6)"><Laptop><Screen view={view} /></Laptop></g>
    </svg>
  );
}
