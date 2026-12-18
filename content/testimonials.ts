/**
 * Real testimonials only. Add one ONLY with the person's written permission (consent: true).
 * Never invent, edit the meaning of, or paraphrase a quote. Leave the list empty and the section stays hidden.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string; // e.g. "Freelance designer, Pune"
  program: "master-class" | "creators" | "marketing-business" | "automation" | "bootcamp";
  photo?: string; // optional, path in /public
  consent: true;
}

export const testimonialsIntro = { eyebrow: "From our learners", title: "In their words" };

export const testimonials: Testimonial[] = [];
