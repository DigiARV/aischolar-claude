import type { ProgramId } from "./programs";

type Outcome = Exclude<ProgramId, "bootcamp">;

/** Each answer adds points to one or more programs. Highest score wins; ties go to the Master Class. */
export const quiz: { q: string; answers: { label: string; score: Partial<Record<Outcome, number>> }[] }[] = [
  {
    q: "What do you want AI to help you with most?",
    answers: [
      { label: "My daily work: emails, docs, research", score: { "master-class": 2 } },
      { label: "Content: posts, reels, scripts", score: { creators: 2 } },
      { label: "Getting more clients and sales", score: { "marketing-business": 2 } },
      { label: "Automating repetitive tasks", score: { automation: 2 } },
    ],
  },
  {
    q: "Which best describes you?",
    answers: [
      { label: "Student or job seeker", score: { "master-class": 2 } },
      { label: "Creator or freelancer", score: { creators: 2, automation: 1 } },
      { label: "Trainer, coach or business owner", score: { "marketing-business": 2 } },
      { label: "Working professional", score: { "master-class": 1, automation: 1 } },
    ],
  },
  {
    q: "How much time can you give it?",
    answers: [
      { label: "Weekends, for a few months", score: { "master-class": 3 } },
      { label: "A few hours a week, for a month", score: { creators: 1, "marketing-business": 1, automation: 1 } },
      { label: "Not sure yet", score: { "master-class": 1 } },
    ],
  },
  {
    q: "How do you use AI today?",
    answers: [
      { label: "Barely, I'm starting from zero", score: { "master-class": 2 } },
      { label: "For small things, like quick questions", score: { "master-class": 1, creators: 1 } },
      { label: "Often, I want to go deeper on one area", score: { automation: 1, "marketing-business": 1, creators: 1 } },
    ],
  },
];

export const quizResults: Record<Outcome, { title: string; why: string }> = {
  "master-class": { title: "AI Master Class", why: "You want a complete, guided path with live practice, and to stay current as AI changes." },
  creators: { title: "AI for Creators", why: "You want to create more content, faster, without losing your own voice." },
  "marketing-business": { title: "AI for Marketing & Business", why: "You want AI to help you win clients, sell better and save time running things." },
  automation: { title: "AI Automation Without Code", why: "You want the repetitive work off your plate, with no coding." },
};
