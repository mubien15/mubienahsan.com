import Link from "next/link";
import { Container } from "@/components/container";
import { EditionArtwork } from "@/components/editorial";
import { SubscribeForm } from "@/components/subscribe-form";
import { EDITIONS } from "@/content/editorial";
import { pageMetadata } from "@/lib/metadata";

const edition = EDITIONS.find((item) => item.id === "issue-004")!;

export const metadata = pageMetadata(edition.href, {
  title: "Building an AI agent is the easy part | Frozen Truth",
  description: "Preview of Letter 004 of Frozen Truth: five lessons from turning messy problems into useful, verifiable AI workflows. Subscribe free to receive the full letter by email.",
});

export default function FourthLetterPreview() {
  return (
    <Container className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/frozentruth" className="text-sm font-semibold text-accent">← Frozen Truth by Mubien Ahsan</Link>
        <article className="mt-8">
          <EditionArtwork edition={edition} />
          <header className="mt-8 border-b border-line pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Letter 004 · December 2026 · Editorial preview</p>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">{edition.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-muted">{edition.subtitle}</p>
            <p className="mt-6 text-sm text-muted">By Mubien Ahsan · AI / Building / Work</p>
          </header>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
            <p>{edition.summary}</p>
            <p>You can already use the <Link href="/playbooks/ai-skill-canvas" className="font-semibold text-accent hover:underline">AI Skill Canvas</Link> and see the <Link href="/projects/ai-governance-agent#demonstration" className="font-semibold text-accent hover:underline">recorded assessment</Link> that the letter walks through.</p>
          </div>
        </article>
        <section id="subscribe" className="mt-10 scroll-mt-24 rounded-3xl border border-blue-200 bg-accent-soft p-6 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Subscriber exclusive</p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-ink">Read the full letter in your inbox.</h2>
          <p className="mt-3 leading-relaxed text-muted">Subscribe to Frozen Truth and Letter 004 comes with your welcome email. Complete letters are free, by email.</p>
          <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
          <p className="mt-3 text-xs text-muted">Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" className="underline">Privacy and email preferences</Link></p>
        </section>
      </div>
    </Container>
  );
}
