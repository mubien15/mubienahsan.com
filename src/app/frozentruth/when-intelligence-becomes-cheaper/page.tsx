import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata = pageMetadata("/frozentruth/when-intelligence-becomes-cheaper", {
  title: "When intelligence becomes cheaper, what becomes valuable? | Frozen Truth",
  description: "Preview of Issue 001 of Frozen Truth. Subscribe free to receive the full editorial by email.",
});

export default function FirstEdition() {
  return (
    <Container className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/frozentruth" className="text-sm font-semibold text-accent">← Frozen Truth by Mubien Ahsan</Link>
        <article className="mt-8">
          <Image src="/images/frozen-truth/issue-001.svg" alt="A single amber crystal stands out among countless blue crystalline shapes on a frozen landscape." width={1200} height={675} unoptimized className="mb-8 aspect-video w-full rounded-2xl object-cover" />
          <header className="border-b border-line pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 · December 2026 · Editorial preview</p>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">When intelligence becomes cheaper, what becomes valuable?</h1>
            <p className="mt-5 text-xl leading-relaxed text-muted">The falling cost of cognitive production could change the economics of work. But producing more answers is not the same as making better decisions.</p>
            <p className="mt-6 text-sm text-muted">By Mubien Ahsan · AI / Economics / Future of work</p>
          </header>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
            <p>When generating an answer becomes inexpensive, where does economic value move? And what happens to the people whose careers were built around producing those answers?</p>
            <p>In the founding edition of Frozen Truth, we examine falling AI costs, the difference between output and meaningful productivity, the verification problem, and the implications for careers and organizations. The complete edition explores the evidence, competing perspectives and practical implications.</p>
          </div>
        </article>
        <section id="subscribe" className="mt-10 scroll-mt-24 rounded-3xl border border-blue-200 bg-accent-soft p-6 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Subscriber exclusive</p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-ink">The full story belongs in your inbox.</h2>
          <p className="mt-3 leading-relaxed text-muted">Get better at working with AI through research-backed insights, real build lessons and practical frameworks. Subscribe for complete editions, free and exclusively by email. Unsubscribe anytime.</p>
          <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
          <p className="mt-3 text-xs text-muted">Published by Mubien Ahsan · <Link href="/legal#mail" className="underline">Privacy and email preferences</Link></p>
        </section>
      </div>
    </Container>
  );
}
