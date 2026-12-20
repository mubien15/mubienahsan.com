import type { Metadata, Viewport } from "next";
import { Figtree, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SubscribePopup } from "@/components/subscribe-popup";
import { SiteAnalytics } from "@/components/site-analytics";

// Bold geometric sans for headlines: confident, warm, high x-height.
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Clean, tight sans for UI + body.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://mubienahsan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mubien · clarity for what comes next",
    template: "%s · Mubien",
  },
  description:
    "Independent research, hands-on experiments and practical guides to help you make sense of AI and build with confidence.",
  keywords: [
    "AI",
    "Claude Code",
    "learn AI",
    "build with AI",
    "AI governance",
    "AI learning",
    "AI limitations",
    "AI ethics",
    "responsible AI",
    "recursive self-improvement",
    "AI tools",
    "Mubien",
  ],
  authors: [{ name: "Mubien" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    locale: "en_US",
    title: "Mubien · clarity for what comes next",
    description:
      "Independent research, hands-on experiments and practical guides to help you make sense of AI and build with confidence.",
    siteName: "Mubien",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mubien · clarity for what comes next",
    description:
      "Independent research, hands-on experiments and practical guides to help you make sense of AI and build with confidence.",
  },
};

// Everyone sees the same cool light theme, whatever their device is set to.
export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#edf4fc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ backgroundColor: "#edf4fc" }}
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink" style={{ backgroundColor: "#edf4fc" }}>
        <a
          data-print-hide
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <SubscribePopup />
        <SiteAnalytics />
      </body>
    </html>
  );
}
