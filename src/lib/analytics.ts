"use client";

type Params = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void }
}

/** Sends one event to GA4 and Meta Pixel (whichever is configured). Safe to call anywhere. */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  const fb: Record<string, string> = { bootcamp_signup: "CompleteRegistration", waitlist_signup: "Lead", contact_submit: "Contact", guide_signup: "Lead" };
  if (fb[event]) window.fbq?.("track", fb[event], params);
  else window.fbq?.("trackCustom", event, params);
}
