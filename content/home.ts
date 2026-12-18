/** Home page copy. Programs, prices, sessions and FAQs live in their own files. */
export const hero = {
  sticker: "Free 2-hour AI Bootcamp · register now", // shown once bootcamp.startsAt is set
  stickerNoDate: "Free 2-hour AI Bootcamp · get notified", // shown while the date is TBA
  titleBefore: "AI you can",
  titleHighlight: "actually",
  titleAfter: "use.",
  lead: "For work, business and daily life. No coding, no jargon, one step at a time.",
  /** One-line offer under the lead. The price is read from content/programs.ts. */
  offer: ["6-month live AI Master Class", "Weekend classes", "No coding"],
  offerPriceSuffix: "intro price",
  primary: { label: "Join the Master Class", href: "/master-class" },
  secondary: { label: "Attend the Free Bootcamp", href: "/bootcamp" },
};

/** Hero mock: an illustrative example of AI drafting an email reply. Names are fictional. */
export const heroMock = {
  alt: "Example: a client email asks for a revised quote, an AI assistant drafts a clear reply, and you send it.",
  window: "Inbox · with your AI assistant",
  from: "Priya (client)",
  fromInitials: "P",
  subject: "Revised quote?",
  time: "10:42",
  message: "Hi! Could you send the revised quote and next steps today? We'd like to start this month.",
  draftLabel: "AI draft",
  thinking: "Reading the thread…",
  reply: "Hi Priya, happy to. The revised quote is attached, with the timeline on page 2. Next step: a 15-minute call on Thursday to confirm the start date. Does 4 pm suit you?",
  edit: "Edit",
  send: "Send",
  sentLabel: "Sent ✓",
  sticker: "Drafted in seconds ✓",
};

export const shelf = { eyebrow: "Tools you'll use", lead: "With AI you can" };

export const video = { eyebrow: "Watch", title: "What stepUpwithAI is, in a minute", placeholder: "Intro video, coming soon" };

export const quizIntro = {
  eyebrow: "2-minute quiz",
  title: "Which program is right for you?",
  lead: "Four quick questions. We'll point you to one program, not all of them.",
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "Three steps, every week",
  steps: [
    { title: "Learn live", text: "A focused live class each Saturday. Real tools, real examples, your questions answered." },
    { title: "Practise", text: "A hands-on lab each Sunday. You try it on your own work while we help." },
    { title: "Stay updated", text: "A monthly Model Update session on what's new, and what's worth your time." },
  ],
};

export const audiences = {
  eyebrow: "Who it's for",
  title: "Wherever you're starting from",
  lead: "No coding, no tech background needed.",
  items: [
    { title: "Students & job seekers", text: "Stand out with AI skills employers are asking for.", tone: "mint" },
    { title: "Working professionals", text: "Get hours back every week on email, documents and research.", tone: "amber" },
    { title: "Creators & freelancers", text: "Make more content and deliver faster, in your own voice.", tone: "coral" },
    { title: "Coaches, trainers & business owners", text: "Market better, sell more and automate the busywork.", tone: "amber" },
  ],
};

export const modulesIntro = {
  eyebrow: "AI Master Class",
  title: "Six months, one skill a month",
  lead: "Each month builds on the last, from first prompts to your own AI assistant.",
};

export const stayCurrent = {
  eyebrow: "Stay current",
  title: "A course ends. AI doesn't.",
  lead: "New AI models launch all the time. Once a month we hold a live Model Update session: what changed, what's worth using, and how it fits your work. When tools change, we update the recordings too.",
  points: ["Monthly Model Update live session", "Recordings refreshed when tools change", "Lifetime access to recordings"],
};

export const liveIntro = {
  eyebrow: "Live sessions",
  title: "Learn live, from people who use AI every day",
  lead: "Guest sessions are added through the program. Dates and speakers are confirmed here first.",
};

export const pricingIntro = {
  eyebrow: "Pricing",
  title: "One program. One clear price.",
};

export const costStrip = {
  eyebrow: "Put it in perspective",
  title: "About ₹55 a day. Less than a café coffee.",
  items: [
    { label: "One food delivery order", value: "~₹400", unit: "one meal", amount: 400 },
    { label: "One café coffee", value: "~₹200", unit: "one cup", amount: 200 },
    { label: "AI Master Class", value: "≈₹55", unit: "a day, for 6 months", amount: 55, highlight: true },
  ],
  note: "Rough café and delivery prices in a big Indian city. ₹9,999 ÷ about 182 days ≈ ₹55.",
};

export const miniIntro = {
  eyebrow: "Mini programs",
  title: "Short, focused, 4–5 weeks",
  lead: "Want one skill, fast? Pick a mini program.",
};

export const comparison = {
  eyebrow: "Compare",
  title: "Not another one-time AI course",
  columns: ["Typical AI course", "stepUpwithAI"],
  rows: [
    { label: "No coding needed", typical: false, us: true },
    { label: "Live classes and labs", typical: false, us: true },
    { label: "Updated every month", typical: false, us: true },
    { label: "Lifetime recordings", typical: false, us: true },
    { label: "Community", typical: false, us: true },
  ],
  note: "Compared with a typical one-time, pre-recorded AI course. Courses vary.",
};

export const community = {
  eyebrow: "Free community",
  title: "Get one useful AI tip a day, free",
  lead: "Join our free WhatsApp channel for short tips, new tools worth trying and session announcements. No spam.",
  cta: "Join the WhatsApp channel",
  pending: "Our WhatsApp channel opens soon. Register for the free bootcamp to be told first.",
  chat: [
    { from: "them", text: "Today's tip: paste your meeting notes and ask for a 5-line summary with action items ✅" },
    { from: "me", text: "Just tried it. Saved me 20 minutes 🙌" },
    { from: "them", text: "New tool this week: here's when it's worth using, and when it isn't." },
  ],
};

export const foundersTeaser = { eyebrow: "Your teacher", title: "Meet Anuj Yadav", cta: "Read the founder's note" };

export const faqTeaser = { eyebrow: "Questions", title: "Good questions, straight answers", cta: "See all FAQs" };

export const closing = {
  title: "AI keeps changing. We keep you current.",
  cta: { label: "Join the Master Class", href: "/master-class" },
  secondary: { label: "Start with the free bootcamp", href: "/bootcamp" },
};
