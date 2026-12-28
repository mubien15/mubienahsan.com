"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DISMISSED_KEY,
  FROZEN_TRUTH_CONFIRMED_KEY,
  FROZEN_TRUTH_REQUESTED_EVENT,
  SubscribeForm,
  readFlag,
  writeFlag,
} from "@/components/subscribe-form";

/** Existing footer invitation still opens the separate free-guide form. */
export const OPEN_SUBSCRIBE_EVENT = "mah:open-subscribe";
type Mode = "newsletter" | "guide";
/** Time on the site, across pages, before the newsletter invitation opens. */
const INVITATION_DELAY_MS = 10_000;

function skipAutomatic(pathname: string) {
  return /^\/(?:api|admin|thank-you|checkout|legal)(?:\/|$)/.test(pathname) ||
    /(?:^|\/)(?:success|cancel|download)(?:\/|$)/.test(pathname) ||
    pathname === "/launch-review/execution-kit";
}

export function SubscribePopup() {
  const [mode, setMode] = useState<Mode | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const offered = useRef(false);
  const requested = useRef(false);
  const visitStart = useRef<number | null>(null);
  const pathname = usePathname();

  const dismiss = useCallback(() => {
    setMode(null);
    dialogRef.current?.close();
    if (returnFocus.current?.isConnected) returnFocus.current.focus({ preventScroll: true });
  }, []);

  // One invitation per fresh visit/document, not on every Next.js navigation.
  // Dismissal is deliberately not persisted: returning visitors see it again.
  useEffect(() => {
    const onGuide = () => {
      offered.current = true;
      returnFocus.current = document.activeElement as HTMLElement | null;
      setMode("guide");
    };
    const onRequested = () => { requested.current = true; };
    window.addEventListener(OPEN_SUBSCRIBE_EVENT, onGuide);
    window.addEventListener(FROZEN_TRUTH_REQUESTED_EVENT, onRequested);
    return () => {
      window.removeEventListener(OPEN_SUBSCRIBE_EVENT, onGuide);
      window.removeEventListener(FROZEN_TRUTH_REQUESTED_EVENT, onRequested);
    };
  }, []);

  useEffect(() => {
    // The layout keeps this mounted, so navigating doesn't restart the wait.
    visitStart.current ??= performance.now();
    const url = new URL(window.location.href);
    if (pathname === "/frozentruth" && url.searchParams.get("status") === "confirmed") {
      writeFlag(FROZEN_TRUTH_CONFIRMED_KEY);
      offered.current = true;
      return;
    }
    if (offered.current || requested.current || readFlag(FROZEN_TRUTH_CONFIRMED_KEY) ||
        skipAutomatic(pathname) || url.searchParams.has("status")) return;
    const timer = window.setTimeout(() => {
      if (offered.current || requested.current || readFlag(FROZEN_TRUTH_CONFIRMED_KEY)) return;
      offered.current = true;
      // Don't interrupt a reader actively typing into a form.
      if (document.activeElement?.matches("input,textarea,select,[contenteditable=true]")) return;
      returnFocus.current = document.activeElement as HTMLElement | null;
      setMode("newsletter");
    }, Math.max(0, visitStart.current + INVITATION_DELAY_MS - performance.now()));
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!mode || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [mode]);

  // A navigation should never leave an old modal covering a new page.
  useEffect(() => {
    if (!mode) return;
    const closeOnNavigation = () => dismiss();
    window.addEventListener("popstate", closeOnNavigation);
    return () => window.removeEventListener("popstate", closeOnNavigation);
  }, [mode, dismiss]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="subscribe-popup-title"
      data-print-hide
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-blue-200 bg-[#edf4fc] p-0 text-ink shadow-2xl backdrop:bg-[#081a35]/65 backdrop:backdrop-blur-sm"
    >
      {mode && <div key={mode} className="relative">
        <button type="button" onClick={dismiss} aria-label="Close signup popup"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#081a35]/80 text-2xl leading-none text-white transition-colors hover:bg-[#24589c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">×</button>
        {mode === "newsletter" ? <>
          <div className="relative isolate overflow-hidden bg-[#081a35] px-6 pb-7 pt-8 text-white sm:px-8 sm:pt-9">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#24589c_0%,transparent_70%)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Independent AI newsletter</p>
            <h2 id="subscribe-popup-title" className="font-display mt-3 pr-5 text-4xl font-semibold tracking-tight sm:text-5xl">Frozen Truth<span className="text-orange">.</span></h2>
            <p className="mt-2 text-xs font-medium text-blue-200">by Mubien Ahsan</p>
            <p className="font-display mt-5 text-xl font-semibold text-blue-100">Clarity for what comes next.</p>
          </div>
          <div className="px-6 pb-6 pt-6 sm:p-8">
            <p className="font-display text-xl font-semibold leading-snug text-[#081a35] sm:text-2xl">Get better at working with AI.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">Research-backed insights, lessons from real AI builds and practical frameworks you can use. Full letters are free, by email.</p>
            <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
            <p className="mt-3 text-xs leading-relaxed text-muted">Free to subscribe. Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" onClick={dismiss} className="underline">Privacy</Link></p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button type="button" onClick={dismiss} className="text-sm font-medium text-muted underline underline-offset-4 hover:text-ink">Not now</button>
              <Link href="/frozentruth#archive" onClick={dismiss} className="text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">See letter previews →</Link>
            </div>
          </div>
        </> : <>
          <div className="bg-[#081a35] px-6 pb-6 pt-8 text-white sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">Free guide</p>
            <h2 id="subscribe-popup-title" className="font-display mt-3 pr-6 text-3xl font-semibold">Take The First Build with you</h2>
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-sm leading-relaxed text-muted">A step-by-step guide to the AI morning brief I actually use — no code, buildable in an evening. Enter your email and it&apos;s yours right away.</p>
            <SubscribeForm source="popup" className="mt-5" onSuccess={() => writeFlag(DISMISSED_KEY)} />
            <p className="mt-3 text-sm leading-relaxed text-muted">I&apos;ll email you a copy too. Unsubscribe from the newsletter anytime. <Link href="/legal#mail" onClick={dismiss} className="underline">Privacy</Link></p>
          </div>
        </>}
      </div>}
    </dialog>
  );
}
