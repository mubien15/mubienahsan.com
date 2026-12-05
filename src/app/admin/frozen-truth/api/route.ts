import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { COOKIE, PATH, SESSION_AGE, configured, validPassword, newSession, seal, unseal } from "@/lib/frozen-truth-admin-auth";
import { articleLink, renderEdition, type Edition } from "@/lib/frozen-truth-edition";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const SENDER = "hello@mubienahsan.com";
const PREFIX = "Frozen Truth | ";
const HEADERS = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };
const json = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: HEADERS });
const fail = (message: string, status = 400) => json({ error: message }, status);
const cookieOptions = { httpOnly: true, secure: true, sameSite: "strict" as const, path: PATH, maxAge: SESSION_AGE };
const session = (r: NextRequest) => unseal("session", r.cookies.get(COOKIE)?.value);
const originOK = (r: NextRequest) => ["https://mubienahsan.com", "https://www.mubienahsan.com"].includes(r.headers.get("origin") || "");
function listId() {
  const id = Number(process.env.BREVO_FROZEN_TRUTH_LIST_ID);
  if (!Number.isSafeInteger(id) || id <= 0 || id === Number(process.env.BREVO_LIST_ID)) throw new Error("Dedicated Frozen Truth list is not configured.");
  return id;
}
class BrevoError extends Error {
  constructor(readonly status: number, readonly endpoint: string) { super("Brevo request failed (" + status + ")."); }
}
// The API key never reaches the browser. All requests target fixed Brevo endpoints.
async function brevo(path: string, method = "GET", body?: unknown) {
  const key = process.env.BREVO_API_KEY;
  if (!key) throw new Error("Brevo is not configured.");
  const res = await fetch("https://api.brevo.com/v3" + path, {
    method, headers: { "api-key": key, accept: "application/json", "content-type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }), cache: "no-store", signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new BrevoError(res.status, path.split("?")[0]);
  return res.status === 204 ? {} : res.json().catch(() => ({}));
}
type Campaign = { id: number; name?: string; subject?: string; status?: string; htmlContent?: string; testSent?: boolean; sender?: { email?: string }; recipients?: { lists?: number[]; segments?: number[]; segmentIds?: number[]; exclusionLists?: number[]; exclusionSegments?: number[] }; statistics?: { globalStats?: Record<string, number> } };
function owned(c: Campaign) {
  const r = c.recipients;
  return !!c.name?.startsWith(PREFIX) && c.sender?.email?.toLowerCase() === SENDER && Array.isArray(r?.lists) && r.lists.length === 1 && r.lists[0] === listId() && !r.segments?.length && !r.segmentIds?.length && !r.exclusionLists?.length && !r.exclusionSegments?.length;
}
function summary(c: Campaign) {
  const g = c.statistics?.globalStats;
  return { id: c.id, name: c.name, subject: c.subject, status: c.status, testSent: c.testSent === true, sent: g?.sent ?? null, delivered: g?.delivered ?? null, clicks: g?.uniqueClicks ?? null, unsubscribed: g?.unsubscriptions ?? null };
}
function fingerprint(c: Campaign) {
  return createHash("sha256").update(JSON.stringify([c.id, c.name, c.subject, c.htmlContent, c.sender?.email, c.recipients?.lists])).digest("hex");
}
async function getCampaign(id: number) {
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error("Invalid campaign ID.");
  const c = await brevo("/emailCampaigns/" + id + "?statistics=globalStats") as Campaign;
  if (!owned(c)) throw new Error("This campaign is not restricted to the Frozen Truth list.");
  return c;
}
function cleanEdition(value: unknown): Edition {
  if (!value || typeof value !== "object") throw new Error("Missing edition.");
  const raw = value as Record<string, unknown>;
  const field = (name: string, max: number, optional = false) => {
    const v = typeof raw[name] === "string" ? raw[name].trim() : "";
    if ((!optional && !v) || v.length > max) throw new Error("Please check the " + name + " field.");
    return v;
  };
  const e = { issue: field("issue", 12), subject: field("subject", 180), preheader: field("preheader", 220, true), headline: field("headline", 240), intro: field("intro", 2500), body: field("body", 24000), articleUrl: field("articleUrl", 500), address: field("address", 500, true) };
  if (!/^[0-9]{1,6}$/.test(e.issue) || !articleLink(e.articleUrl)) throw new Error("Use a numeric issue number and a Frozen Truth article URL.");
  return e;
}
function errorResponse(e: unknown) {
  if (e instanceof BrevoError) { console.warn("Frozen Truth admin: Brevo operation rejected", e.status, e.endpoint); return fail(e.message + " Review Brevo sender and account settings.", 502); }
  if (e instanceof Error && ["TimeoutError","AbortError"].includes(e.name)) return fail("Brevo timed out. Refresh before retrying to check whether the action completed.", 502);
  return fail(e instanceof Error ? e.message : "Request failed.");
}
export async function GET(req: NextRequest) {
  if (!configured()) return fail("Dashboard locked. Configure the private password in Vercel.", 503);
  if (!session(req)) return fail("Sign in to continue.", 401);
  try {
    const id = req.nextUrl.searchParams.get("campaign");
    if (id) {
      const c = await getCampaign(Number(id));
      return json({ campaign: { ...summary(c), html: c.htmlContent ?? "" } });
    }
    const [list, report] = await Promise.all([brevo("/contacts/lists/" + listId()), brevo("/emailCampaigns?limit=100&offset=0&sort=desc&excludeHtmlContent=true&statistics=globalStats")]);
    const campaigns: Campaign[] = Array.isArray(report.campaigns) ? report.campaigns : [];
    return json({ list: { id: listId(), name: list.name, contacts: list.uniqueSubscribers ?? list.totalSubscribers ?? null, blacklisted: list.totalBlacklisted ?? null }, campaigns: campaigns.filter(owned).map(summary), truncated: Number(report.count ?? 0) > 100 });
  } catch (e) { return errorResponse(e); }
}
export async function POST(req: NextRequest) {
  if (!originOK(req)) return fail("Invalid request origin.", 403);
  if (!configured()) return fail("Dashboard locked. Configure the private password in Vercel.", 503);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail("JSON required.", 415);
  let data: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 65000) return fail("Request is too large.", 413);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("Invalid request.");
    data = parsed;
  } catch { return fail("Invalid request."); }
  if (data.action === "login") {
    // Require a randomly generated, long password. Delay unsuccessful attempts.
    if (typeof data.password !== "string" || !validPassword(data.password)) { await new Promise(r => setTimeout(r, 1000)); return fail("Incorrect password.", 401); }
    const res = json({ ok: true });
    res.cookies.set(COOKIE, newSession(), cookieOptions);
    return res;
  }
  const userSession = session(req);
  if (!userSession) return fail("Sign in again.", 401);
  if (data.action === "logout") { const res = json({ ok: true }); res.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 }); return res; }
  try {
    if (data.action === "create") {
      const e = cleanEdition(data.edition);
      const result = await brevo("/emailCampaigns", "POST", { name: PREFIX + e.issue + " | " + e.headline.slice(0, 90), sender: { name: "Frozen Truth by Mubien Ahsan", email: SENDER }, replyTo: SENDER, subject: e.subject, previewText: e.preheader, htmlContent: renderEdition(e), recipients: { listIds: [listId()] }, mirrorActive: true });
      return json({ ok: true, id: result.id });
    }
    const c = await getCampaign(Number(data.id));
    if (c.status !== "draft") return fail("Only draft campaigns can be modified, tested or sent.", 409);
    if (data.action === "test") {
      const address = typeof data.email === "string" ? data.email.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address) || address.length > 254) return fail("Enter one valid test email address.");
      await brevo("/emailCampaigns/" + c.id + "/sendTest", "POST", { emailTo: [address] });
      return json({ ok: true, ticket: seal("tested", userSession + ":" + fingerprint(c), 7200) });
    }
    if (data.action === "send") {
      if (data.confirm !== "SEND " + c.id) return fail("Type the exact confirmation shown on screen.");
      if (typeof data.ticket !== "string" || unseal("tested", data.ticket) !== userSession + ":" + fingerprint(c)) return fail("Send a test of this exact saved draft again before publishing.", 409);
      if (!c.htmlContent || c.htmlContent.includes("[MAILING ADDRESS REQUIRED BEFORE SENDING]") || !/data-ft-address=["']1["']/.test(c.htmlContent) || !/\{\{\s*unsubscribe\s*\}\}/.test(c.htmlContent)) return fail("The saved draft needs a valid mailing address and unsubscribe link. Create a corrected draft.");
      await brevo("/emailCampaigns/" + c.id + "/sendNow", "POST");
      return json({ ok: true });
    }
    return fail("Unknown action.");
  } catch (e) { return errorResponse(e); }
}
