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
  banner: { eyebrow: "Free · live · 2 hours", title: "Not sure yet? Start with the free bootcamp.", cta: "Register free", ctaNoDate: "Get notified" },
  /** Form copy. The "NoDate" versions are used while startsAt is null, so nobody "registers" for an undated event. */
  form: {
    title: "Save your free seat",
    lead: "We'll send the session link by email and WhatsApp.",
    cta: "Register free",
    consent: "I agree to receive the session link and reminders by email and WhatsApp.",
    titleNoDate: "Get the date first",
    leadNoDate: "We'll email and WhatsApp you the date and joining link as soon as it's set.",
    ctaNoDate: "Notify me",
    consentNoDate: "I agree to receive the bootcamp date, joining link and reminders by email and WhatsApp.",
  },
  thankYou: {
    title: "You're registered!",
    titleNoDate: "You're on the list!",
    lead: "We've got your details. Next, join the WhatsApp group so you get the session link and reminders.",
    leadNoGroup: "We've got your details.",
    leadNoDate: "We've got your details and will email you the date and joining link as soon as it's set.",
    groupCta: "Join the WhatsApp group",
    pendingGroup: "We'll email you the session link and WhatsApp group details before the bootcamp.",
    next: "While you wait, see what the Master Class covers.",
  },
};

/** Picks the dated or undated version of a piece of bootcamp copy. */
export const byDate = <T,>(dated: T, undated: T): T => (bootcamp.startsAt ? dated : undated);
