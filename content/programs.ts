/**
 * All programs, prices and inclusions. Edit here; pages and cards update automatically.
 *
 * PRICING INTEGRITY
 * `originalPriceInr` is shown struck through next to the intro price ONLY when
 * `showOriginalPrice` is true. Indian consumer rules (CCPA dark-pattern guidelines)
 * treat a "was" price that was never genuinely charged as misleading. Keep
 * `showOriginalPrice: true` only if this program has actually been sold at that price.
 */

export type ProgramId = "master-class" | "creators" | "marketing-business" | "automation" | "bootcamp";
export type Tone = "amber" | "coral" | "mint";

export interface Program {
  id: ProgramId;
  slug: string;
  name: string;
  badge: string;
  hook: string;
  heroTitle: string;
  heroLead: string;
  duration: string;
  format: string[];
  priceInr: number | null; // null = free
  priceUsd?: number;
  originalPriceInr?: number;
  showOriginalPrice?: boolean;
  /** Months to spread the price over for the "about ₹X a month" line. */
  monthlyOver?: number;
  inclusions: string[];
  audience: string[];
  outcomes: string[];
  curriculum: { title: string; points: string[] }[];
  curriculumNote?: string;
  faqIds: string[];
  tone: Tone;
  icon: "spark" | "play" | "chart" | "flow" | "bolt";
  seoTitle: string;
  seoDescription: string;
}

export const programs: Program[] = [
  {
    id: "master-class",
    slug: "master-class",
    name: "AI Master Class",
    badge: "Flagship · 6 months",
    hook: "Six months of live classes and labs, so AI becomes part of how you work.",
    heroTitle: "Six months to use AI like it's second nature",
    heroLead:
      "Live weekend classes, hands-on labs and a monthly update on new AI models. No coding. You learn it, practise it and stay current.",
    duration: "6 months",
    format: ["Saturday 2-hour live class", "Sunday 2-hour hands-on lab", "Monthly Model Update live session"],
    priceInr: 9999,
    originalPriceInr: 24999,
    // Hidden until verified: only show a struck-through price that was genuinely charged (CCPA dark-pattern rules).
    // Set to true once you can show the Master Class was sold at ₹24,999.
    showOriginalPrice: false,
    monthlyOver: 6,
    inclusions: [
      "Saturday 2-hour live class, every week",
      "Sunday 2-hour hands-on lab, every week",
      "Monthly Model Update live session",
      "Lifetime access to recordings",
      "WhatsApp community",
      "Certificate of completion",
    ],
    audience: [
      "Professionals who want to save hours every week",
      "Students and job seekers building an AI edge",
      "Creators, freelancers and coaches growing their work",
      "Small business owners who want more done with less",
    ],
    outcomes: [
      "Use the right AI tool for each task, with confidence",
      "Write, research and plan faster without losing quality",
      "Create content, visuals and short videos with AI",
      "Automate repetitive work without writing code",
      "Build a simple AI assistant for your own work",
    ],
    curriculum: [
      { title: "Month 1 · AI foundations", points: ["How AI tools work, in plain English", "Prompting that gets useful answers", "ChatGPT, Claude, Gemini: when to use which"] },
      { title: "Month 2 · AI for everyday work", points: ["Email, documents and meeting notes", "Research and summaries you can trust", "Spreadsheets and data, explained simply"] },
      { title: "Month 3 · Content and creativity", points: ["Writing posts, scripts and captions", "Images, voice and short video with AI", "Keeping your own voice"] },
      { title: "Month 4 · Marketing and business growth", points: ["Offers, messaging and customer research", "Ads and campaigns with AI help", "Sales follow-ups and proposals"] },
      { title: "Month 5 · Automation without code", points: ["Connect apps with n8n and Make", "Automate leads, replies and reports", "Test, fix and trust your workflows"] },
      { title: "Month 6 · Your AI assistant", points: ["Build a simple AI assistant for your work", "Put it all together in a final project", "A plan to keep improving after the course"] },
    ],
    curriculumNote: "Topics are refreshed as AI tools change.",
    faqIds: ["coding", "missed-class", "recordings", "refund", "certificate", "updates"],
    tone: "amber",
    icon: "spark",
    seoTitle: "AI Master Class: 6-month live AI program",
    seoDescription:
      "Six months of live weekend AI classes and labs, plus a monthly Model Update session. No coding. Intro price ₹9,999 with a 7-day refund.",
  },
  {
    id: "creators",
    slug: "creators",
    name: "AI for Creators",
    badge: "Creators",
    hook: "Ideas, scripts and edits for a week of posts, in one sitting.",
    heroTitle: "Create more content, in less time, still in your voice",
    heroLead:
      "A short, focused program for creators who want AI to help with ideas, scripts, visuals and editing, without sounding like a robot.",
    duration: "4–5 weeks",
    format: ["Live weekly sessions", "Practical assignments", "Recordings of every session"],
    priceInr: 3999,
    priceUsd: 49,
    inclusions: ["4–5 weeks of live sessions", "Ready-to-use prompt and script templates", "Recordings of every session", "WhatsApp community"],
    audience: ["Instagram, YouTube and LinkedIn creators", "Freelance writers and editors", "Anyone starting a personal brand"],
    outcomes: [
      "Plan a month of content ideas in an hour",
      "Write hooks, scripts and captions faster",
      "Make thumbnails, visuals and voiceovers with AI",
      "Edit short videos faster",
    ],
    curriculum: [
      { title: "Week 1 · Ideas and planning", points: ["Find content ideas your audience wants", "Build a simple content calendar"] },
      { title: "Week 2 · Writing", points: ["Hooks, scripts and captions with AI", "Keep your own voice"] },
      { title: "Week 3 · Visuals and voice", points: ["Thumbnails and images", "AI voiceovers and music"] },
      { title: "Week 4 · Video", points: ["Faster short-form editing", "Repurpose one video into many posts"] },
      { title: "Week 5 · Your system", points: ["A repeatable weekly content workflow", "Q&A and reviews"] },
    ],
    curriculumNote: "The final week-by-week schedule is shared before the start date.",
    faqIds: ["coding", "recordings", "refund", "mini-vs-master"],
    tone: "coral",
    icon: "play",
    seoTitle: "AI for Creators: 4–5 week program",
    seoDescription: "Use AI for content ideas, scripts, visuals and video editing, in your own voice. 4–5 weeks, live, ₹3,999.",
  },
  {
    id: "marketing-business",
    slug: "marketing-business",
    name: "AI for Marketing & Business",
    badge: "Business",
    hook: "For trainers, coaches and small business owners who want more clients.",
    heroTitle: "Use AI to market, sell and run your business better",
    heroLead:
      "Built for trainers, coaches and small business owners. Learn to use AI for your offer, marketing, sales and day-to-day operations.",
    duration: "4–5 weeks",
    format: ["Live weekly sessions", "Work on your own business", "Recordings of every session"],
    priceInr: 5999,
    priceUsd: 79,
    inclusions: ["4–5 weeks of live sessions", "Marketing and sales prompt templates", "Recordings of every session", "WhatsApp community"],
    audience: ["Trainers and coaches", "Small business owners", "Consultants and freelancers"],
    outcomes: [
      "Sharpen your offer and message with AI research",
      "Create a month of marketing content quickly",
      "Write better ads, emails and sales pages",
      "Save hours on admin and customer replies",
    ],
    curriculum: [
      { title: "Week 1 · Offer and audience", points: ["Customer research with AI", "A clearer offer and message"] },
      { title: "Week 2 · Content marketing", points: ["Posts, emails and newsletters", "A simple content plan"] },
      { title: "Week 3 · Ads and sales", points: ["Ad copy and creatives", "Sales pages and proposals"] },
      { title: "Week 4 · Operations", points: ["Customer replies and FAQs", "Admin, documents and reports"] },
      { title: "Week 5 · Your growth plan", points: ["Put it together for your business", "Q&A and reviews"] },
    ],
    curriculumNote: "The final week-by-week schedule is shared before the start date.",
    faqIds: ["coding", "recordings", "refund", "mini-vs-master"],
    tone: "amber",
    icon: "chart",
    seoTitle: "AI for Marketing & Business: 4–5 week program",
    seoDescription:
      "For trainers, coaches and small business owners: use AI for your offer, marketing, sales and operations. 4–5 weeks, live, ₹5,999.",
  },
  {
    id: "automation",
    slug: "automation",
    name: "AI Automation Without Code",
    badge: "Automation",
    hook: "Let the repetitive work run itself. No coding.",
    heroTitle: "Automate the boring work, without writing code",
    heroLead:
      "Connect your apps and let AI handle the repetitive tasks: leads, replies, reports and reminders. Visual tools, step by step.",
    duration: "4–5 weeks",
    format: ["Live weekly sessions", "Build real workflows", "Recordings of every session"],
    priceInr: 7999,
    priceUsd: 99,
    inclusions: ["4–5 weeks of live sessions", "Workflow templates to copy", "Recordings of every session", "WhatsApp community"],
    audience: ["Professionals drowning in repetitive tasks", "Small teams and business owners", "Freelancers who want to offer automation"],
    outcomes: [
      "Understand triggers, actions and AI steps",
      "Build automations with n8n and Make",
      "Automate leads, follow-ups and reports",
      "Test and fix workflows with confidence",
    ],
    curriculum: [
      { title: "Week 1 · Automation basics", points: ["Triggers, actions and data", "Your first workflow"] },
      { title: "Week 2 · Add AI", points: ["Summarise, sort and draft with AI steps", "Keep a human check where it matters"] },
      { title: "Week 3 · Leads and follow-ups", points: ["Capture leads automatically", "Follow-up messages and reminders"] },
      { title: "Week 4 · Reports and ops", points: ["Weekly reports on autopilot", "Documents and data flows"] },
      { title: "Week 5 · Your workflow", points: ["Build one for your own work", "Q&A and reviews"] },
    ],
    curriculumNote: "The final week-by-week schedule is shared before the start date.",
    faqIds: ["coding", "recordings", "refund", "mini-vs-master"],
    tone: "mint",
    icon: "flow",
    seoTitle: "AI Automation Without Code: 4–5 week program",
    seoDescription: "Automate leads, replies and reports with n8n, Make and AI, with no coding. 4–5 weeks, live, ₹7,999.",
  },
  {
    id: "bootcamp",
    slug: "bootcamp",
    name: "2-Hour AI Bootcamp",
    badge: "Free",
    hook: "Two hours, live and free. Leave with AI tricks you'll use the same day.",
    heroTitle: "Free 2-hour AI Bootcamp",
    heroLead: "A live, beginner-friendly session. Learn the AI tools worth your time and try them with us. Free, registration required.",
    duration: "2 hours",
    format: ["Live online session", "Beginner friendly", "Free, registration required"],
    priceInr: null,
    inclusions: ["2-hour live session", "Hands-on demos", "Q&A"],
    audience: ["Anyone curious about AI", "No experience needed"],
    outcomes: ["Know which AI tools to use for what", "Write prompts that get useful answers", "Save time on one real task the same day"],
    curriculum: [],
    faqIds: [],
    tone: "mint",
    icon: "bolt",
    seoTitle: "Free 2-Hour AI Bootcamp",
    seoDescription: "Register for a free, live 2-hour AI bootcamp. Beginner friendly, no coding.",
  },
];

export const getProgram = (id: ProgramId) => programs.find((p) => p.id === id)!;
export const miniPrograms = programs.filter((p) => ["creators", "marketing-business", "automation"].includes(p.id));
