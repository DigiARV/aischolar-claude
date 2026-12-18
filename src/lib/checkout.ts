import type { ProgramId } from "@content/programs";

/**
 * Checkout adapter. One URL per program from env (e.g. a Razorpay Payment Page later).
 * Env vars must be referenced literally so Next.js can inline them.
 * No URL → the CTA opens a waitlist form instead. No payment flow is built here.
 */
const urls: Partial<Record<ProgramId, string | undefined>> = {
  "master-class": process.env.NEXT_PUBLIC_CHECKOUT_MASTER_CLASS,
  creators: process.env.NEXT_PUBLIC_CHECKOUT_CREATORS,
  "marketing-business": process.env.NEXT_PUBLIC_CHECKOUT_MARKETING_BUSINESS,
  automation: process.env.NEXT_PUBLIC_CHECKOUT_AUTOMATION,
};

export const checkoutUrl = (id: ProgramId): string | null => {
  const u = urls[id];
  return u && /^https:\/\//.test(u) ? u : null;
};
