import Link from "next/link";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <defs>
        <linearGradient id="lm" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5b3fe6" />
          <stop offset="1" stopColor="#ff6b4a" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#lm)" />
      <path d="M10 29h7.5v-7H25v-7h5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="30" cy="9.500" r="2.600" fill="#fff" />
    </svg>
  );
}

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Step Up With AI home">
      <LogoMark />
      <span className={`text-lg font-semibold tracking-tight ${dark ? "text-white" : "text-heading"}`}>
        Step Up <span className="font-normal opacity-80">With AI</span>
      </span>
    </Link>
  );
}
