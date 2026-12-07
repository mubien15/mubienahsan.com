import Link from "next/link";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata = pageMetadata("/frozentruth", {
  title: "Frozen Truth by Mubien Ahsan",
  description: "Independent perspectives on technology, economics, risk and a rapidly changing world. Explore editorial previews and subscribe free for full editions, exclusively by email.",
});

export default async function FrozenTruth({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  return (
    <Container className="py-10 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl bg-[#081a35] px-6 py-10 text-white sm:p-12 lg:p-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#2563c455,transparent_65%)]" />
        <div className="relative max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.19em] text-blue-200">An independent publication</p>
          <h1 className="font-display mt-5 text-5xl font-semibold leading-none tracking-tight sm:text-7xl lg:text-8xl">Frozen Truth<span className="text-[#f28b54]">.</span></h1>
          <p className="mt-3 text-sm font-medium text-blue-200">by Mubien Ahsan</p>
          <p className="font-display mt-7 text-2xl font-semibold sm:text-3xl">Clarity for what comes next.</p>
          <p className="mt-4 max-w-xl leading-relaxed text-blue-100">Independent perspectives on technology, economics, risk and a rapidly changing world. What is changing, why it matters, and what could happen next. Full editions are delivered exclusively to subscribers by email.</p>
          <p className="mt-5 text-xs font-medium uppercase tracking-wider text-blue-200">Technology · Economics · Risk · Society · Subscriber-exclusive editions</p>
        </div>
      </section>
      <nav aria-label="Publication navigation" className="mt-5 flex flex-wrap gap-3">
        <Link href="#archive" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">Edition previews</Link>
        <Link href="/research" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Research →</Link>
        <Link href="/library" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Library →</Link>
      </nav>
      <section id="subscribe" className="mt-8 scroll-mt-24 rounded-3xl border border-blue-200 bg-accent-soft p-6 sm:p-9">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Independent thinking. Delivered to your inbox.</h2>
          <p className="mt-3 leading-relaxed text-muted">Get the complete research-backed articles, original perspectives and references exclusively by email. The website publishes only previews. Free to subscribe. Unsubscribe anytime.</p>
          {status === "confirmed" ? <p role="status" className="mt-4 rounded-xl border border-line bg-surface p-4 text-ink">You’re subscribed. Thank you for reading Frozen Truth.</p> : status && ["expired","invalid","failed"].includes(status) ? <p role="alert" className="mt-4 text-sm text-ink">Your subscription could not be confirmed. Please request a fresh confirmation below.</p> : null}
          <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
          <p className="mt-3 text-xs text-muted">Published by Mubien Ahsan · <Link href="/legal#mail" className="underline">Privacy and email preferences</Link></p>
        </div>
      </section>
      <section id="archive" className="mt-12 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">The editorial archive</p>
        <h2 className="font-display mt-2 text-3xl font-semibold text-ink">Edition previews</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">Explore the questions behind each edition. Subscribe to receive the full articles in your inbox.</p>
        <div className="mt-5 rounded-3xl border border-blue-200 bg-accent-soft p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Upcoming · Issue 002 · AI / Society</p>
          <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">The Singularity Won’t Announce Itself</h3>
          <p className="mt-4 text-lg font-medium text-ink">What happens when technological progress moves faster than humanity’s ability to comprehend it?</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">What if the technological singularity arrives without a recognizable beginning? This upcoming edition examines recursive self-improvement, the divide between machine time and human time, and whether our institutions can keep pace with accelerating intelligence.</p>
          <Link href="#subscribe" className="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">Subscribe to receive this edition →</Link>
        </div>
        <Link href="/frozentruth/when-intelligence-becomes-cheaper" className="group mt-5 block rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 · December 2026 · Subscriber exclusive</p>
          <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink group-hover:text-accent sm:text-4xl">When intelligence becomes cheaper, what becomes valuable?</h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">A research-backed deep dive into falling AI costs, the economics of knowledge work, the verification problem, and how individuals and organizations can prepare.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-accent">Read the preview →</span>
        </Link>
      </section>
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link href="/research" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Go deeper</h2><p className="mt-2 text-sm leading-relaxed text-muted">Independent research, frameworks and sources.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Explore research →</span></Link>
        <Link href="/lab" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Explore the implications</h2><p className="mt-2 text-sm leading-relaxed text-muted">Interactive experiments in the Future Lab.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Open the lab →</span></Link>
      </section>
    </Container>
  );
}
