/**
 * Founders. Anything in [BRACKETS] is a placeholder and listed in TODO.md.
 * Only add credentials you can verify. `photo` is a path in /public (leave "" for the monogram).
 */
export const founders = [
  {
    name: "Anuj Yadav",
    role: "Founder · AI Educator · Digital Business Coach",
    credentials: "Ex-IBM · IIM Alumni",
    photo: "", // TODO: add /public/founders/anuj.jpg
    front: "Certified data scientist who has worked with companies like IBM. Now helps people and businesses put AI to work, without the jargon.",
    back: "Anuj has spent his career at the meeting point of data, technology and business, working with global companies and their teams. He started stepUpwithAI to make practical AI simple for everyone who works.",
    /** Companies and clients worked with, as supplied by Anuj. Shown as names, not logos. */
    companies: ["IBM", "Citi", "HSBC", "Goldman Sachs", "Morgan Stanley", "Genpact", "PayPal", "eBay"],
    links: [] as { label: string; url: string }[],
  },
  // To add a co-founder, copy the object above and fill in verified details only.
];

export const foundersNote = {
  eyebrow: "A note from the founder",
  title: "Why I built stepUpwithAI",
  paragraphs: [
    "Most people I meet have tried an AI tool, got a so-so answer, and moved on. Not because AI isn't useful, but because nobody showed them how to use it on their real work.",
    "And the tools keep changing. A course you finish today can feel out of date in a few months.",
    "So I built something different: live classes where you practise on your own work, and a monthly update so you never fall behind. Plain English, no coding, one step at a time.",
  ],
  signoff: "Anuj Yadav, Founder",
};

export const mission = {
  eyebrow: "About us",
  title: "Practical AI, for everyone who works",
  lead: "stepUpwithAI teaches AI you can actually use, for work, business and daily life. No coding, no hype, and always up to date.",
  values: [
    { title: "Useful over impressive", text: "If you can't use it on Monday, we don't teach it." },
    { title: "Live, not just recorded", text: "You learn faster when you can ask, try and get help." },
    { title: "Always current", text: "AI changes monthly, so our classes do too." },
    { title: "Honest", text: "Clear prices, a clear refund policy and no fake urgency." },
  ],
};
