import Link from "next/link";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/frozentruth/when-intelligence-becomes-cheaper", {
  title: "When intelligence becomes cheaper, what becomes valuable? | Frozen Truth",
  description: "A thought experiment about the economics of AI, human judgment, and preparing for uncertainty.",
});

export default function FirstEdition() {
  return (
    <Container className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl"><Link href="/frozentruth" className="text-sm font-semibold text-accent">← Frozen Truth by Mubien Ahsan</Link></div>
      <article id="briefing" className="mx-auto mt-12 max-w-3xl scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 / Founding perspective / December 2026</p>
        <h1 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">When intelligence becomes cheaper, what becomes valuable?</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">A thought experiment about the economics of AI, the value of human judgment, and how to prepare for uncertainty.</p>
        <div className="mt-8 space-y-8 text-base leading-8 text-ink">
          <section><h3 className="font-display text-2xl font-semibold">01 / The development</h3><p className="mt-3">AI tools can already assist with writing, analysis, coding and research. If the cost of producing a first draft or generating alternatives continues to fall, the economics of knowledge work could change. That does not mean expertise disappears: producing an answer and establishing whether it is correct are different tasks.</p></section>
          <section><h3 className="font-display text-2xl font-semibold">02 / The bigger picture</h3><p className="mt-3">When output becomes easier to generate, attention and trust become more important. Organizations may need stronger ways to verify results and assign responsibility. Workers may find that their value shifts toward understanding the problem, assessing evidence, managing exceptions and making decisions under uncertainty. These are possible outcomes, not a prediction of how quickly every industry will change.</p><p className="mt-3">There is a tension here: the same systems that help us produce work can help us check it. The question is not simply whether people or machines are better at a given task, but whether the overall workflow produces results we can trust.</p></section>
          <section className="rounded-2xl border border-blue-200 bg-accent-soft p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">03 / The experiment</h3><p className="mt-3">Compare 22 occupational groups using a March 2026 research baseline, then choose how widely AI might be used by 2030 and explore what that could mean for your work.</p><Link href="/lab#career-scenario" className="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-strong">Open the Future Lab →</Link></section>
          <section><h3 className="font-display text-2xl font-semibold">04 / What it means for you</h3><p className="mt-3">Pick one recurring task you do each week. Experiment with AI assistance, define what a good result looks like, and document where it fails. Build the ability to evaluate the work, not just generate it. That is a practical starting point regardless of which adoption scenario comes true.</p></section>
          <section className="border-t border-line pt-6"><h3 className="font-display text-xl font-semibold">Further reading</h3><p className="mt-2">Explore the underlying questions of <Link href="/research/learning-and-self-improvement" className="text-accent underline">AI learning and self-improvement</Link>, <Link href="/research/autonomy-governance" className="text-accent underline">meaningful oversight</Link> and <Link href="/essays/the-verification-gap.pdf" className="text-accent underline">the verification gap</Link>.</p><p className="mt-3 text-sm text-muted">Editorial perspective, not an empirical forecast. The scenario assumptions are explained alongside the experiment.</p></section>
        </div>
      </article>

      <section className="mx-auto mt-12 max-w-3xl rounded-2xl border border-blue-200 bg-accent-soft p-6">
        <h2 className="font-display text-2xl font-semibold text-ink">Read the next edition</h2>
        <p className="mt-2 text-muted">Subscribe to Frozen Truth for new perspectives delivered to your inbox.</p>
        <Link href="/frozentruth#subscribe" className="mt-4 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">Subscribe free →</Link>
      </section>
    </Container>
  );
}
