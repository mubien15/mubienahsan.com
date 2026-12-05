import Link from "next/link";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata = pageMetadata("/frozentruth", {
  title: "Frozen Truth by Mubien Ahsan",
  description: "Independent perspectives on technology, economics, risk and a rapidly changing world. Read the latest edition and subscribe for new issues.",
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
          <p className="mt-4 max-w-xl leading-relaxed text-blue-100">Independent perspectives on technology, economics, risk and a rapidly changing world. What is changing, why it matters, and what could happen next.</p>
          <p className="mt-5 text-xs font-medium uppercase tracking-wider text-blue-200">Technology · Economics · Risk · Society</p>
        </div>
      </section>
      <nav aria-label="Insights topics" className="mt-5 flex flex-wrap gap-3">
        <Link href="#archive" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">Editions</Link>
        <Link href="/research" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Research →</Link>
        <Link href="/library" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Library →</Link>
      </nav>
      <section id="subscribe" className="mt-8 scroll-mt-24 rounded-3xl border border-blue-200 bg-accent-soft p-6 sm:p-9">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">A thoughtful read for a changing world.</h2>
          <p className="mt-3 leading-relaxed text-muted">Receive new editions of Frozen Truth by Mubien Ahsan by email. Free to read, with the aim of publishing weekly. Unsubscribe anytime.</p>
          {status === "confirmed" ? <p role="status" className="mt-4 rounded-xl border border-line bg-surface p-4 text-ink">You’re subscribed. Thank you for reading Frozen Truth.</p> : status && ["expired","invalid","failed"].includes(status) ? <p role="alert" className="mt-4 text-sm text-ink">Your subscription could not be confirmed. Please request a fresh confirmation below.</p> : null}
          <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
          <p className="mt-3 text-xs text-muted">Published by Mubien Ahsan · <Link href="/legal#mail" className="underline">Privacy and email preferences</Link></p>
        </div>
      </section>
      <section id="archive" className="mt-12 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">The archive</p>
        <h2 className="font-display mt-2 text-3xl font-semibold text-ink">Latest edition</h2>
        <Link href="/frozentruth/when-intelligence-becomes-cheaper" className="group mt-5 block rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 · December 2026 · 9 min read</p>
          <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink group-hover:text-accent sm:text-4xl">When intelligence becomes cheaper, what becomes valuable?</h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">A research-backed deep dive into falling AI costs, the economics of knowledge work, the verification problem, and how individuals and organizations can prepare.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-accent">Read the edition →</span>
        </Link>
      </section>
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link href="/research" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Go deeper</h2><p className="mt-2 text-sm leading-relaxed text-muted">Independent research, frameworks and sources.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Explore research →</span></Link>
        <Link href="/lab" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Explore the implications</h2><p className="mt-2 text-sm leading-relaxed text-muted">Interactive experiments in the Future Lab.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Open the lab →</span></Link>
      </section>
    </Container>
  );
}
