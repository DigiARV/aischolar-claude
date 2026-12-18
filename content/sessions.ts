/**
 * Live sessions. `date` is ISO (YYYY-MM-DD) or null for "TBA".
 * `placeholder: true` marks an unconfirmed session: it is NOT shown on the site until you fill it in and remove the flag.
 */
export interface LiveSession {
  id: string;
  label: string;
  title: string;
  speaker: string;
  speakerRole: string;
  date: string | null;
  time?: string;
  format: string;
  outcomes: string[];
  placeholder?: boolean;
}

export const sessions: LiveSession[] = [
  {
    id: "s1",
    label: "Session 1",
    title: "Model Update: what's new in AI this month",
    speaker: "Anuj Yadav",
    speakerRole: "Founder, stepUpwithAI",
    date: null,
    format: "Online, live · 90 minutes",
    outcomes: ["The new AI tools and models worth knowing", "Which ones to use for your work", "Live Q&A"],
  },
  {
    id: "s2",
    label: "Session 2",
    title: "Guest session",
    speaker: "[ADD GUEST NAME]",
    speakerRole: "[ADD GUEST ROLE]",
    date: null,
    format: "Online, live",
    outcomes: ["[ADD TOPIC 1]", "[ADD TOPIC 2]", "[ADD TOPIC 3]"],
    placeholder: true,
  },
];

export const whosNext = { title: "Who's next?", text: "We're lining up people who use AI in their work every day. The next guest will be announced here." };
