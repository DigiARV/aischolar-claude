/**
 * "What you'll build": one real output per Master Class month (matches the curriculum in programs.ts).
 * These describe what students make in the labs, not results anyone has achieved. Keep them that way.
 */
export const buildsIntro = {
  eyebrow: "What you'll build",
  title: "Six things you'll have built by month six",
  lead: "Not just topics. Each month ends with something you keep using at work.",
};

export type BuildMock = "prompts" | "email" | "calendar" | "campaign" | "automation" | "assistant";

export const builds: { month: number; title: string; text: string; mock: BuildMock }[] = [
  { month: 1, title: "Your personal prompt library", text: "Tested prompts for the tasks you do every week, saved and ready to reuse.", mock: "prompts" },
  { month: 2, title: "An inbox that drafts itself", text: "Replies, summaries and meeting notes drafted by AI. You check and send.", mock: "email" },
  { month: 3, title: "A month of content, planned", text: "A content calendar with hooks, scripts and visuals, made in an afternoon.", mock: "calendar" },
  { month: 4, title: "A campaign you can test", text: "An offer, ad copy variations and a follow-up sequence, written with AI.", mock: "campaign" },
  { month: 5, title: "A lead follow-up that runs itself", text: "New enquiry in, personalised reply out. No code, built with n8n or Make.", mock: "automation" },
  { month: 6, title: "Your own AI assistant", text: "An assistant set up with your files and instructions, for your actual work.", mock: "assistant" },
];

export const mockCopy = {
  prompts: ["Summarise this report in 5 bullets", "Rewrite this in my tone", "Draft a polite follow-up"],
  email: { from: "Rahul (team)", line: "Notes from today's call?", status: "Summary drafted ✓" },
  calendar: { days: ["M", "T", "W", "T", "F", "S", "S"], items: ["Reel", "Post", "", "Carousel", "Reel", "", "Story"] },
  campaign: [{ tag: "A", text: "Save 5 hours a week" }, { tag: "B", text: "Your evenings, back" }, { tag: "C", text: "Work smarter, not later" }],
  automation: ["New enquiry", "AI writes reply", "Sent on WhatsApp"],
  assistant: { q: "What's on my plate today?", a: "2 client calls, 1 proposal due at 5 pm. Want a draft?" },
};
