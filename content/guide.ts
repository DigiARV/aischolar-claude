/** Free lead magnet: a PDF guide given in exchange for an email (see public/guides). */
export const guide = {
  eyebrow: "Free guide",
  title: "10 AI prompts that can save you an hour a week",
  lead: "Copy-paste prompts for email, meetings, documents, content and planning. Works with ChatGPT, Claude or Gemini. No sign-up to any tool needed.",
  points: ["Inbox triage and replies in your tone", "Meeting notes into action items", "A weekly plan you'll actually follow"],
  pages: "5-page PDF",
  cta: "Get the free guide",
  consent: "I agree to receive the guide and occasional AI tips by email. Unsubscribe anytime.",
  done: "Here's your guide. We've also added you to our AI tips list.",
  downloadLabel: "Download the PDF",
  file: "/guides/10-ai-prompts.pdf",
};

/** The guide's prompts. Also used to generate the PDF (scripts/build-guide.mjs). */
export const guidePrompts = [
  { title: "Triage your inbox", use: "Monday morning, or any time email piles up.", prompt: "Here are the emails waiting for me: [paste subjects and first lines]. Sort them into: reply today, reply this week, just FYI. For each \"reply today\" email, draft a 3-line reply in a friendly, professional tone." },
  { title: "Meeting notes to action items", use: "Right after any meeting.", prompt: "Here are my rough meeting notes: [paste]. Turn them into: a 5-line summary, a list of action items with owner and due date, and a short follow-up email I can send to everyone who attended." },
  { title: "Write in your own voice", use: "When AI drafts sound like a robot.", prompt: "Here are 3 messages I've written: [paste]. Describe my writing style in 5 bullets. Then rewrite this draft in exactly that style: [paste draft]." },
  { title: "Summarise a long document", use: "Reports, proposals, policy documents.", prompt: "Summarise this for a busy manager: 5 bullets, the one decision that's needed, and any numbers that matter. Quote the exact line for anything important. [paste document]" },
  { title: "Learn anything, fast", use: "A new topic, tool or term at work.", prompt: "Explain [topic] to me like a helpful colleague would, in plain English, with one example from [your industry]. Then ask me 3 short questions to check I understood." },
  { title: "Spreadsheet formulas", use: "When you're stuck in Excel or Google Sheets.", prompt: "My Google Sheet has these columns: [list columns]. Write the formula to [what you want, e.g. total sales per month for each city]. Explain in one line how it works." },
  { title: "Content ideas with hooks", use: "Planning posts or short videos.", prompt: "I'm a [your role] who helps [audience] with [topic]. Give me 10 short-video ideas, each with a one-line hook. Order them from easiest to film to hardest." },
  { title: "Send a quote or proposal", use: "Following up on a sales conversation.", prompt: "Write a short email sending a quote to [client name] for [service] at [price]. Include what's included, the timeline and one clear next step. Tone: warm and confident, not salesy." },
  { title: "Plan your week", use: "Sunday evening or Monday morning.", prompt: "Here's my to-do list and calendar for this week: [paste]. Make a realistic plan: my top 3 priorities, what to batch together, and what I should delegate or drop." },
  { title: "Get a second opinion", use: "Before you send or publish something important.", prompt: "Act as a sharp but kind reviewer. Here's my [email / post / plan]: [paste]. Point out the 3 biggest weaknesses and suggest a fix for each. Don't rewrite the whole thing." },
];

export const guideTips = [
  "Give context: who you are, who it's for, and what good looks like.",
  "Say the format you want: bullets, a table, 3 lines, an email.",
  "Paste an example of what you like. AI copies patterns well.",
  "Ask it to ask you questions first when the task is fuzzy.",
  "Always check facts, numbers and names before you use the output.",
];

export const guideSafety = "Never paste passwords, bank details, or other people's personal or confidential data into an AI tool unless your company has approved that tool for it.";
