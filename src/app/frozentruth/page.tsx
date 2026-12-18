import Link from "next/link";
import Image from "next/image";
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
      <section className="brand-hero relative isolate overflow-hidden rounded-3xl bg-[#081a35] px-6 py-10 text-white sm:p-12 lg:p-16">
        <div aria-hidden className="brand-hero-light pointer-events-none absolute inset-0 -z-10" />
        <div className="relative max-w-3xl">
          <p className="brand-enter text-xs font-semibold uppercase tracking-[0.19em] text-blue-200">An independent publication</p>
          <h1 className="brand-phrase brand-delay-1 font-display mt-5 text-5xl font-semibold leading-none tracking-tight sm:text-7xl lg:text-8xl">Frozen Truth<span className="text-[#f28b54]">.</span></h1>
          <p className="brand-enter brand-delay-2 mt-3 text-sm font-medium text-blue-200">by Mubien Ahsan</p>
          <p className="brand-enter brand-delay-3 font-display mt-7 text-2xl font-semibold sm:text-3xl">Clarity for what comes next.</p>
          <p className="brand-enter brand-delay-3 mt-4 max-w-xl leading-relaxed text-blue-100">Independent perspectives on technology, economics, risk and a rapidly changing world. What is changing, why it matters, and what could happen next. Full editions are delivered exclusively to subscribers by email.</p>
          <p className="brand-enter brand-delay-4 mt-5 text-xs font-medium uppercase tracking-wider text-blue-200">Technology · Economics · Risk · Society · Subscriber-exclusive editions</p>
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
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">Explore the ideas behind Frozen Truth, from the founding edition onward. Every complete article is reserved for email subscribers.</p>
        <div className="mt-6 grid gap-5">
          <article id="issue-001" className="brand-scroll-in scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-10 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <Image src="/images/frozen-truth/issue-001.svg" alt="A single amber crystal stands out among countless blue crystalline shapes on a frozen landscape." width={1200} height={675} unoptimized className="aspect-video w-full rounded-2xl object-cover" />
            <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 · December 2026 · AI / Economics / Work</p>
            <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">When intelligence becomes cheaper, what becomes valuable?</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">As AI lowers the cost of producing answers, the economics of knowledge work could change fundamentally. This edition examines where economic value may move, why cheaper output is not necessarily more productive work, and what the growing importance of judgment, verification and trust could mean for careers and organizations.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
              <Link href="/frozentruth/when-intelligence-becomes-cheaper" className="text-sm font-semibold text-accent hover:underline">Read the preview →</Link>
              <Link href="#subscribe" className="text-sm font-semibold text-accent hover:underline">Subscribe free →</Link>
              <span className="text-xs text-muted">Full edition reserved for subscribers</span>
            </div>
            </div>
          </article>
          <article id="issue-002" className="brand-scroll-in scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-10 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <Image src="/images/frozen-truth/issue-002.svg" alt="A lone figure approaches a dark monolith with a narrow glowing edge in a vast frozen landscape." width={1200} height={675} unoptimized className="aspect-video w-full rounded-2xl object-cover" />
            <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 002 · December 2026 · AI / Society / Governance</p>
            <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">The Singularity Won’t Announce Itself</h3>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-ink">What happens when technological progress moves faster than humanity’s ability to comprehend it?</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">The technological singularity is often imagined as a dramatic turning point. But what if it arrives gradually, through breakthroughs that become ordinary before we understand their consequences? Taking Sam Altman’s remarks about living through the singularity as a starting point, this edition explores how AI-assisted research could accelerate the development of AI itself, why human institutions operate on a different clock, and how the gap between technological capability and meaningful oversight could become a systemic risk. It distinguishes what is already happening from what remains hypothetical.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
              <Link href="#subscribe" className="text-sm font-semibold text-accent hover:underline">Subscribe free →</Link>
              <span className="text-xs text-muted">Full edition reserved for subscribers</span>
            </div>
            </div>
          </article>
          <article id="issue-003" className="brand-scroll-in scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-10 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="relative overflow-hidden rounded-2xl aspect-video">
              <Image src="/images/frozen-truth/issue-003.png" alt="A towering wave of ice rises above distant data-center lights on a frozen horizon." width={1672} height={1005} unoptimized className="h-full w-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#081a35]/65 via-[#081a35]/15 to-transparent" />
              <span className="absolute bottom-4 left-5 font-display text-5xl font-semibold tracking-tight text-white drop-shadow-lg sm:text-6xl">2027<span className="text-[#f28b54]">.</span></span>
            </div>
            <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 003 · December 2026 · AI / Cybersecurity / Society</p>
            <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">2027: A world struggling to keep up</h3>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-ink">My view on the year ahead: what happens when technology accelerates faster than our ability to adapt?</p>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">The final months of 2026 offered a glimpse of a more connected, more vulnerable world. In this edition, I explore why businesses may deliberately disconnect to protect critical operations, why AI infrastructure could become a major target, how voice-first technology could change our relationship with screens, and how accelerating AI development may shift us from convenience to dependence. These are personal views grounded in developments already underway, not certainties about the future.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
              <Link href="#subscribe" className="text-sm font-semibold text-accent hover:underline">Subscribe free →</Link>
              <span className="text-xs text-muted">Full edition reserved for subscribers</span>
            </div>
            </div>
          </article>
        </div>
      </section>
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link href="/research" className="brand-flow-card rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Go deeper</h2><p className="mt-2 text-sm leading-relaxed text-muted">Independent research, frameworks and sources.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Explore research →</span></Link>
        <Link href="/lab" className="brand-flow-card rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Explore the implications</h2><p className="mt-2 text-sm leading-relaxed text-muted">Interactive experiments in the Future Lab.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Open the lab →</span></Link>
      </section>
    </Container>
  );
}
