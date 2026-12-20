import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { emailShell, sendEmail } from "@/lib/brevo";
import { parseReaderQuestion, readerQuestionHtml } from "@/lib/reader-question";

export const runtime = "nodejs";

const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });

// Best-effort per-instance throttling; this is not a distributed rate limiter.
// Do not persist addresses or log message content.
const attempts = new Map<string, { count: number; expires: number }>();
function canSend(request: Request) {
  const now = Date.now();
  if (attempts.size >= 1000) {
    for (const [key, entry] of attempts) if (entry.expires <= now) attempts.delete(key);
    if (attempts.size >= 1000) return false;
  }
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = createHash("sha256").update(ip).digest("hex");
  const entry = attempts.get(key);
  if (entry && entry.expires > now) {
    if (entry.count >= 3) return false;
    entry.count++;
  } else {
    attempts.set(key, { count: 1, expires: now + 10 * 60 * 1000 });
  }
  return true;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) return fail("Please send your question from this website.", 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("Invalid request.", 415);

  const reader = request.body?.getReader();
  if (!reader) return fail("Please complete the question form.", 400);
  let body = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 12000) {
        await reader.cancel();
        return fail("Your message is too long. Please shorten it.", 413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return fail("Invalid request. Please try again.", 400);
  }

  let payload: unknown;
  try { payload = JSON.parse(body); } catch { return fail("Invalid request.", 400); }
  if (payload && typeof payload === "object" && "website" in payload && typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({ success: true });
  }
  const parsed = parseReaderQuestion(payload);
  if (!parsed.ok) return fail(parsed.error, 400);

  const apiKey = process.env.BREVO_API_KEY;
  const recipient = process.env.READER_QUESTION_EMAIL?.trim();
  if (!apiKey || !recipient) return fail("The question form is temporarily unavailable. Please try again later.", 503);

  if (!canSend(request)) return fail("Please wait a few minutes before sending another question.", 429);
  const sent = await sendEmail({
    to: recipient,
    subject: "New Frozen Truth reader question",
    html: emailShell(readerQuestionHtml(parsed.enquiry), { unsubscribe: false, publication: "frozen-truth" }),
  }, apiKey);
  if (!sent.ok) {
    console.error("reader-question: delivery unavailable", sent.status ?? "network");
    return fail("Your question could not be delivered. Please try again later.", 503);
  }
  return NextResponse.json({ success: true });
}
