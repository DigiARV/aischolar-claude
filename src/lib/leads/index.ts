import type { Lead } from "./validate";

/**
 * Lead adapter. Pick a provider with LEAD_PROVIDER (server-only env):
 *  - "sheets":  POST JSON to a Google Apps Script web app (GOOGLE_SHEETS_WEBHOOK_URL)
 *  - "brevo":   add a contact to a Brevo list (BREVO_API_KEY + BREVO_LIST_ID_*)
 *  - "webhook": POST JSON to any URL, e.g. Zapier/Make (LEAD_WEBHOOK_URL)
 * Unset → "none": the API answers 503 and the form says sign-ups aren't connected yet.
 */
export type SaveResult = { ok: true } | { ok: false; reason: "not_configured" | "provider_error" };

export async function saveLead(lead: Lead): Promise<SaveResult> {
  const provider = (process.env.LEAD_PROVIDER || "none").toLowerCase();
  try {
    if (provider === "sheets") return await postJson(process.env.GOOGLE_SHEETS_WEBHOOK_URL, lead);
    if (provider === "webhook") return await postJson(process.env.LEAD_WEBHOOK_URL, lead);
    if (provider === "brevo") return await brevo(lead);
  } catch {
    return { ok: false, reason: "provider_error" };
  }
  return { ok: false, reason: "not_configured" };
}

async function postJson(url: string | undefined, lead: Lead): Promise<SaveResult> {
  if (!url) return { ok: false, reason: "not_configured" };
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), redirect: "follow", signal: AbortSignal.timeout(10000) });
  return res.ok ? { ok: true } : { ok: false, reason: "provider_error" };
}

async function brevo(lead: Lead): Promise<SaveResult> {
  const key = process.env.BREVO_API_KEY;
  const list = { bootcamp: process.env.BREVO_LIST_ID_BOOTCAMP, waitlist: process.env.BREVO_LIST_ID_WAITLIST, contact: process.env.BREVO_LIST_ID_CONTACT, guide: process.env.BREVO_LIST_ID_GUIDE }[lead.kind];
  if (!key || !list) return { ok: false, reason: "not_configured" };
  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": key, "Content-Type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      email: lead.email,
      updateEnabled: true,
      listIds: [Number(list)],
      attributes: { FIRSTNAME: lead.name, WHATSAPP: lead.whatsapp, ROLE: lead.role, PROGRAM: lead.program, MESSAGE: lead.message, SOURCE: lead.source },
    }),
    signal: AbortSignal.timeout(10000),
  });
  return res.ok || res.status === 204 ? { ok: true } : { ok: false, reason: "provider_error" };
}
