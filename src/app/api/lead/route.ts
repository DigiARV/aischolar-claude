import { NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { parseLead } from "@/lib/leads/validate";

// Basic per-IP rate limit (per server instance). Good enough to stop casual abuse.
const hits = new Map<string, number[]>();
const LIMIT = 8;
const WINDOW = 10 * 60 * 1000;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }
  // Honeypot: real people never fill this hidden field. Pretend success, store nothing.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const { lead, errors } = parseLead(body);
  if (!lead) return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });

  const result = await saveLead(lead);
  if (!result.ok) return NextResponse.json({ ok: false, error: result.reason }, { status: result.reason === "not_configured" ? 503 : 502 });
  return NextResponse.json({ ok: true });
}
