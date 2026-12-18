const P = ({ d, className = "size-6" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d} /></svg>
);
export const icons = {
  spark: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6",
  play: "M7 5l12 7-12 7z",
  chart: "M4 19h16M7 15l4-4 3 3 5-6",
  flow: "M5 6h5v5H5zM14 13h5v5h-5zM10 8.5h2.5a2 2 0 0 1 2 2V13",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  cap: "M3 9l9-4 9 4-9 4zM7 11v4c0 1.5 2.2 3 5 3s5-1.5 5-3v-4M21 9v5",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  check: "M5 12.5l4.5 4.5L19 7",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  x: "M6 6l12 12M18 6 6 18",
  chevron: "M6 9l6 6 6-6",
  calendar: "M7 3v3m10-3v3M4 8h16M5 5h14v15H5z",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0",
  refund: "M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  whatsapp: "M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9.5c.4 2 2.5 4.1 4.5 4.5l1.3-1.2 2 .9c-.2 1.3-1.3 2-2.6 1.8-3-.5-5.7-3.2-6.2-6.2-.2-1.3.5-2.4 1.8-2.6l.9 2z",
  instagram: "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm8 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm5-9.5h.01",
  youtube: "M3 8.5C3 6.6 4.6 5 6.5 5h11C19.4 5 21 6.6 21 8.5v7c0 1.9-1.6 3.5-3.5 3.5h-11A3.5 3.5 0 0 1 3 15.5zM10 9v6l5-3z",
  linkedin: "M4 4h16v16H4zM8 10v6m0-8.5v.01M12 16v-3.5a2 2 0 0 1 4 0V16M12 10v6",
  xsocial: "M4 4l16 16M20 4 4 20",
};
export const Icon = ({ name, className }: { name: keyof typeof icons; className?: string }) => <P d={icons[name]} className={className} />;
