export type LeadKind = "bootcamp" | "waitlist" | "contact" | "guide";
export interface Lead {
  kind: LeadKind;
  name: string;
  email: string;
  whatsapp?: string;
  role?: string;
  program?: string;
  message?: string;
  consent: boolean;
  source?: string;
  createdAt: string;
}

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const isEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
export const isPhone = (p: string) => /^\+?[0-9\s-]{8,16}$/.test(p);

/** Returns a clean lead or a map of field errors. */
export function parseLead(body: Record<string, unknown>): { lead?: Lead; errors?: Record<string, string> } {
  const kind = str(body.kind) as LeadKind;
  const errors: Record<string, string> = {};
  if (!["bootcamp", "waitlist", "contact", "guide"].includes(kind)) errors.kind = "Unknown form.";
  const lead: Lead = {
    kind,
    name: str(body.name, 80),
    email: str(body.email, 120).toLowerCase(),
    whatsapp: str(body.whatsapp, 20) || undefined,
    role: str(body.role, 60) || undefined,
    program: str(body.program, 60) || undefined,
    message: str(body.message, 2000) || undefined,
    consent: body.consent === true || body.consent === "true" || body.consent === "on",
    source: str(body.source, 120) || undefined,
    createdAt: new Date().toISOString(),
  };
  if (lead.name.length < 2) errors.name = "Please enter your name.";
  if (!isEmail(lead.email)) errors.email = "Please enter a valid email.";
  if (kind === "bootcamp" && !(lead.whatsapp && isPhone(lead.whatsapp))) errors.whatsapp = "Please enter a valid WhatsApp number.";
  if (kind === "bootcamp" && !lead.role) errors.role = "Please choose your role.";
  if (kind === "contact" && !lead.message) errors.message = "Please write a message.";
  if (!lead.consent) errors.consent = "Please tick the box to continue.";
  return Object.keys(errors).length ? { errors } : { lead };
}
