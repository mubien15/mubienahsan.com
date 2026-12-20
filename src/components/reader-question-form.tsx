"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

const FIELD = "mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink outline-none transition-colors focus:border-accent-strong focus:ring-2 focus:ring-accent/20 disabled:opacity-60";

export function ReaderQuestionForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/reader-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
        signal: AbortSignal.timeout(25000),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.error || "Your question could not be sent. Please try again later.");
      }
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error && err.name !== "TimeoutError" && err.name !== "AbortError" ? err.message : "The request timed out. Please try again later.");
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return <div className="mt-6">
    <div role="status" aria-live="polite" aria-atomic="true">
      {status === "sent" && <div className="rounded-2xl border border-mint/25 bg-mint-soft/50 p-6">
        <h3 className="font-display text-2xl text-ink">Thanks for sharing.</h3>
        <p className="mt-3 leading-relaxed text-muted">Your question was sent. I appreciate you taking the time to share what matters to you.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-semibold text-accent-strong underline underline-offset-4">Send another question</button>
      </div>}
    </div>
    {status !== "sent" && <form onSubmit={submit} className="space-y-5" aria-label="Send Mubien a reader question">
      <fieldset disabled={status === "sending"} className="space-y-5">
        <legend className="sr-only">Your reader question</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium text-ink">What field do you work in? <span className="font-normal text-muted">(optional)</span>
            <input name="profession" maxLength={120} placeholder="e.g. Finance, education, student" autoComplete="organization-title" className={FIELD} />
          </label>
          <label className="block text-sm font-medium text-ink">Email for a reply <span className="font-normal text-muted">(optional)</span>
            <input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className={FIELD} />
          </label>
        </div>
        <label className="block text-sm font-medium text-ink">What question or challenge is on your mind?
          <textarea name="question" required minLength={10} maxLength={2000} rows={5} placeholder="What are you trying to understand, build, or solve? Tell me a little about it." className={FIELD + " resize-y"} />
        </label>
        <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>
      <p className="text-sm leading-relaxed text-muted">You can send this anonymously, without signing up for anything. Please leave out confidential information. <Link href="/legal#reader-questions" className="text-accent-strong underline underline-offset-4">How your question is handled</Link>.</p>
      {status === "error" && <p role="alert" className="rounded-xl border border-flame/25 bg-flame-soft p-4 text-sm text-flame">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-orange px-6 py-3 text-base font-semibold text-white transition-colors hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong disabled:cursor-wait disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Send me your question →"}
      </button>
    </form>}
  </div>;
}
