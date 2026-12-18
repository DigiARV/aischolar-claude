/**
 * Brand, navigation, contact and social links.
 * Empty strings are hidden in the UI, never shown as dead links.
 */
export const site = {
  name: "stepUpwithAI",
  tagline: "AI you can actually use, for work, business and daily life. No coding.",
  description:
    "Live, practical AI classes for students, professionals, creators, coaches and small business owners. No coding, updated every month.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.stepupwithai.com").replace(/\/$/, ""),
  locale: "en_IN",
  contactEmail: "enquiry@stepupwithai.com",
  /** WhatsApp links. Leave empty until real links exist; buttons stay hidden. */
  whatsapp: {
    communityChannel: "", // TODO: free WhatsApp channel link
    bootcampGroup: "", // TODO: bootcamp WhatsApp group link
    /** Number for the "Ask a question" button, with country code, e.g. "+91 98765 43210". Empty = button hidden. */
    chatNumber: "", // TODO
    chatMessage: "Hi! I have a question about stepUpwithAI.",
  },
  /** Intro video. Leave empty to hide the video section. YouTube or Vimeo embed URL. */
  introVideoUrl: "",
  socials: [
    { label: "Instagram", url: "", icon: "instagram" },
    { label: "YouTube", url: "", icon: "youtube" },
    { label: "LinkedIn", url: "", icon: "linkedin" },
    { label: "X", url: "", icon: "xsocial" },
  ] as const,
};

export const nav = {
  primary: [
    { label: "Master Class", href: "/master-class" },
    { label: "Free Bootcamp", href: "/bootcamp" },
    { label: "FAQ", href: "/faq" },
    { label: "About", href: "/about" },
  ],
  miniPrograms: { label: "Mini Programs", items: ["creators", "marketing-business", "automation"] as const },
  cta: { label: "Join Master Class", href: "/master-class#pricing" },
};

export const footer = {
  blurb: "Practical AI classes for people who want results, not jargon.",
  columns: [
    {
      title: "Programs",
      links: [
        { label: "AI Master Class", href: "/master-class" },
        { label: "AI for Creators", href: "/creators" },
        { label: "AI for Marketing & Business", href: "/marketing-business" },
        { label: "AI Automation Without Code", href: "/automation" },
        { label: "Free AI Bootcamp", href: "/bootcamp" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "Refund Policy", href: "/refund" },
      ],
    },
  ],
  note: "Tool names and logos belong to their owners and are shown only to name the tools we teach. We are not affiliated with them.",
};
