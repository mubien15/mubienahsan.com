import Link from "next/link";
import { EditionArtwork, TopicGrid, ReaderQuestion } from "@/components/editorial";
import { EDITIONS, TOPICS, topicHref } from "@/content/editorial";
import { Pill } from "@/components/ui";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata = pageMetadata("/frozentruth", {
  title: "Frozen Truth by Mubien Ahsan",
  description: "Get better at working with AI. Research-backed insights, lessons from real AI builds and practical frameworks. Subscribe free for complete editions by email.",
});

export default async function FrozenTruth({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  return (
    <Container className="py-10 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl bg-[#081a35] px-6 py-10 text-white sm:p-12 lg:p-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#2563c455,transparent_65%)]" />
        <div className="relative max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.19em] text-orange">Independent AI newsletter</p>
          <h1 className="font-display mt-5 text-5xl font-semibold leading-none tracking-tight sm:text-7xl lg:text-8xl">Frozen Truth<span className="text-orange">.</span></h1>
          <p className="mt-3 text-sm font-medium text-blue-200">by Mubien Ahsan</p>
          <p className="font-display mt-7 text-2xl font-semibold sm:text-3xl">Clarity for what comes next.</p>
          <p className="mt-4 max-w-xl leading-relaxed text-blue-100">I share research-backed insights, lessons from building with AI and practical frameworks to help you solve problems, make better decisions and navigate what’s changing in work and society.</p>
          <p className="mt-5 text-xs font-medium uppercase tracking-wider text-blue-200">AI insights · Practical builds · Trust &amp; governance · Future of work</p>
        </div>
      </section>
      <nav aria-label="Publication navigation" className="mt-5 flex flex-wrap gap-3">
        <Link href="#archive" className="rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white">Edition previews</Link>
        <Link href="#topics" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">What you’ll get</Link>
        <Link href="/playbooks" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">AI playbooks</Link>
        <Link href="#reader-questions" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Ask a question</Link>
      </nav>
      <section id="subscribe" className="mt-8 scroll-mt-24 rounded-3xl border border-orange bg-surface p-6 sm:p-9">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Get better at working with AI.</h2>
          <p className="mt-3 leading-relaxed text-muted">Join me for in-depth articles, real build lessons and practical approaches you can apply in your own work. Get the complete editions free, in your inbox.</p>
          {status === "confirmed" ? <p role="status" className="mt-4 rounded-xl border border-line bg-surface p-4 text-ink">You’re subscribed. Thank you for reading Frozen Truth.</p> : status && ["expired","invalid","failed"].includes(status) ? <p role="alert" className="mt-4 text-sm text-ink">Your subscription could not be confirmed. Please request a fresh confirmation below.</p> : null}
          <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
          <p className="mt-3 text-xs text-muted">Free to read. Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" className="underline">Privacy and email preferences</Link></p>
        </div>
      </section>
      <section id="archive" className="mt-12 scroll-mt-24">
        <h2 className="font-display text-3xl font-semibold text-ink">Latest editions</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">Explore the editorial archive, newest first. Issue 004 is open to everyone. The other complete editions are for email subscribers.</p>
        <div className="mt-6 grid gap-5">
          {EDITIONS.map(edition => <article key={edition.id} id={edition.id} className="scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-10 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <EditionArtwork edition={edition} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">{edition.meta}</p>
              <h3 className="font-display mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">{edition.title}</h3>
              {edition.subtitle && <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-ink">{edition.subtitle}</p>}
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{edition.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">{TOPICS.filter(topic => edition.topics.includes(topic.slug)).map(topic => <Link key={topic.slug} href={topicHref(topic.slug)}><Pill tone={topic.tone}>{topic.title}</Pill></Link>)}</div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
                {(edition.open || edition.id === "issue-001") && <Link href={edition.href} className="text-sm font-semibold text-accent hover:underline">{edition.open ? "Read the full issue →" : "Read the preview →"}</Link>}
                <Link href="#subscribe" className="text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Subscribe free →</Link>
                <span className="text-xs text-muted">{edition.open ? "Open to everyone" : "Full edition reserved for subscribers"}</span>
              </div>
              <div className="mt-5 rounded-xl border border-line bg-accent-soft p-4"><p className="text-xs font-semibold uppercase tracking-widest text-accent">Go deeper · Public resource</p><Link href={edition.companion.href} className="mt-2 inline-block font-semibold text-ink hover:text-accent">{edition.companion.title} →</Link><p className="mt-1 text-sm leading-relaxed text-muted">{edition.companion.description}</p>{edition.id === "issue-004" && <Link href="/projects/ai-governance-agent#demonstration" className="mt-4 block text-sm font-semibold text-accent hover:underline">See the assessment walkthrough →</Link>}</div>
            </div>
          </article>)}
        </div>
      </section>
      <section id="topics" className="mt-12 scroll-mt-24"><h2 className="font-display text-3xl font-semibold text-ink">What you’ll get from Frozen Truth</h2><p className="mb-5 mt-3 text-muted">Four ways to get better at working with AI. Explore public guides, case studies and edition previews by topic.</p><TopicGrid /></section>
      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link href="/playbooks" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Put ideas into practice</h2><p className="mt-2 text-sm leading-relaxed text-muted">Open playbooks and templates for building useful workflows, evaluating AI and redesigning work.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Read the playbooks →</span></Link>
        <Link href="/research" className="rounded-2xl border border-line bg-surface p-6 hover:border-accent"><h2 className="font-display text-xl font-semibold text-ink">Go deeper</h2><p className="mt-2 text-sm leading-relaxed text-muted">Independent research, frameworks and sources.</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Explore research →</span></Link>
      </section>
      <div className="mt-12"><ReaderQuestion /></div>
    </Container>
  );
}
