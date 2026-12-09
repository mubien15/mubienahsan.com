"use client";

import { useEffect } from "react";

type AnalyticsEvent = { url: string; [key: string]: unknown };
type AnalyticsWindow = Window & { va?: (...args: unknown[]) => void; vaq?: unknown[][] };

// Vercel's documented first-party Web Analytics script. No custom events,
// third-party tracking scripts, or tracking on preview deployments.
export function SiteAnalytics() {
  useEffect(() => {
    if (!["mubienahsan.com", "www.mubienahsan.com"].includes(window.location.hostname)) return;
    if (document.querySelector("script[data-site-analytics]")) return;

    const w = window as AnalyticsWindow;
    w.va = w.va || ((...args: unknown[]) => { (w.vaq ||= []).push(args); });
    w.va("beforeSend", (event: AnalyticsEvent) => {
      try {
        const url = new URL(event.url, window.location.origin);
        // Never send query strings, fragments, or private/transaction routes.
        if (/^\/(?:api|admin|thank-you|checkout)(?:\/|$)/i.test(url.pathname) ||
            /(?:^|\/)(?:success|cancel|download)(?:\/|$)/i.test(url.pathname) ||
            /(?:^|\/)[A-Za-z0-9_-]{40,}(?:\/|$)/.test(url.pathname)) return null;
        url.search = "";
        url.hash = "";
        return { ...event, url: url.toString() };
      } catch {
        return null;
      }
    });

    const script = document.createElement("script");
    script.src = "/_vercel/insights/script.js";
    script.defer = true;
    script.dataset.siteAnalytics = "1";
    document.head.appendChild(script);
  }, []);

  return null;
}
