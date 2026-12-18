import Image from "next/image";

/** A tool logo in an outlined tile. Logo files live in /public/logos. */
export const ToolLogo = ({ file, name, size = 72, decorative = false, className = "" }: { file: string; name: string; size?: number; decorative?: boolean; className?: string }) => (
  <span className={`grid shrink-0 place-items-center rounded-[18px] border-2 border-ink bg-surface ${className}`} style={{ width: size, height: size }}>
    <Image src={`/logos/${file}.svg`} alt={decorative ? "" : name} width={Math.round(size * 0.52)} height={Math.round(size * 0.52)} unoptimized />
  </span>
);
