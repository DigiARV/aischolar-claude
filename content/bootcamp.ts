/**
 * Free bootcamp. `startsAt` must be a real ISO date-time with offset, e.g. "2027-01-10T11:00:00+05:30".
 * Leave null and no countdown is shown. Never set a fake date to create urgency.
 */
export const bootcamp = {
  startsAt: null as string | null,
  dateLabel: "Date to be announced",
  durationLabel: "2 hours · online, live",
  title: "Free 2-Hour AI Bootcamp",
  lead: "A live, beginner-friendly session. Learn which AI tools are worth your time and try them with us. Free, registration required.",
  agenda: [
    { title: "The AI tools worth your time", text: "ChatGPT, Claude, Gemini and more: what each is good at." },
    { title: "Prompts that work", text: "A simple way to ask so you get useful answers." },
    { title: "Try it live", text: "Use AI on one real task from your work or study." },
    { title: "Q&A", text: "Bring your questions." },
  ],
  roles: ["Student", "Job seeker", "Working professional", "Creator or freelancer", "Trainer or coach", "Small business owner", "Other"],
  banner: { eyebrow: "Free · live · 2 hours", title: "Not sure yet? Start with the free bootcamp.", cta: "Register free" },
  thankYou: {
    title: "You're registered!",
    lead: "We've got your details. Next, join the WhatsApp group so you get the session link and reminders.",
    groupCta: "Join the WhatsApp group",
    pendingGroup: "We'll email you the session link and WhatsApp group details before the bootcamp.",
    next: "While you wait, see what the Master Class covers.",
  },
};
