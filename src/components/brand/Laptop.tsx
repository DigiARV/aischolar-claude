import type { ReactNode } from "react";

/** A stylised laptop. Children are drawn on a 290x180 screen canvas. */
export function Laptop({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect x="44" y="12" width="312" height="204" rx="14" fill="#14122b" />
      <circle cx="200" cy="18" r="1.8" fill="#3b3860" />
      <svg x="55" y="23" width="290" height="180" viewBox="0 0 290 180" overflow="hidden">
        <rect width="290" height="180" rx="6" fill="#fbf8f3" />
        {children}
      </svg>
      <path d="M20 216h360l-12 16a10 10 0 0 1-8 4H40a10 10 0 0 1-8-4z" fill="#d9d4e8" />
      <path d="M20 216h360" stroke="#b9b3d1" strokeWidth="1.5" />
      <rect x="165" y="216" width="70" height="6" rx="3" fill="#b9b3d1" />
    </g>
  );
}
