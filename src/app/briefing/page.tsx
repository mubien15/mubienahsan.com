import Link from "next/link";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata = pageMetadata("/briefing", {
  title: "Insights",
  description: "Independent perspectives on technology, risk, society and the future of work, with practical implications and interactive experiments.",
});

export default function Briefing() {
  return (
    <Container className="py-10 sm:py-16">
      <section className="rounded-3xl bg-[#081a35] p-7 text-white sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Perspective / Implications / Action</p>
        <h1 className="font-display mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">Insights<span className="text-[#f28b54]">.</span></h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">Briefings, independent research and carefully selected reading on technology, risk and the future of work. Less noise, more context.</p>
      </section>
      <nav aria-label="Insights topics" className="mt-5 flex flex-wrap gap-3"><Link href="#briefing" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">The Briefing</Link><Link href="/research" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Research →</Link><Link href="/library" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Library →</Link></nav>
      <article id="briefing" className="mx-auto mt-12 max-w-3xl scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Issue 001 / Founding perspective / December 2026</p>
        <h2 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">When intelligence becomes cheaper, what becomes valuable?</h2>
        <p className="mt-5 text-xl leading-relaxed text-muted">A thought experiment about the economics of AI, the value of human judgment, and how to prepare for uncertainty.</p>
        <div className="mt-8 space-y-8 text-base leading-8 text-ink">
          <section><h3 className="font-display text-2xl font-semibold">01 / The development</h3><p className="mt-3">AI tools can already assist with writing, analysis, coding and research. If the cost of producing a first draft or generating alternatives continues to fall, the economics of knowledge work could change. That does not mean expertise disappears: producing an answer and establishing whether it is correct are different tasks.</p></section>
          <section><h3 className="font-display text-2xl font-semibold">02 / The bigger picture</h3><p className="mt-3">When output becomes easier to generate, attention and trust become more important. Organizations may need stronger ways to verify results and assign responsibility. Workers may find that their value shifts toward understanding the problem, assessing evidence, managing exceptions and making decisions under uncertainty. These are possible outcomes, not a prediction of how quickly every industry will change.</p><p className="mt-3">There is a tension here: the same systems that help us produce work can help us check it. The question is not simply whether people or machines are better at a given task, but whether the overall workflow produces results we can trust.</p></section>
          <section className="rounded-2xl border border-blue-200 bg-accent-soft p-6 sm:p-8"><h3 className="font-display text-2xl font-semibold">03 / The experiment</h3><p className="mt-3">Compare 22 occupational groups using a March 2026 research baseline, then explore how closing different portions of the AI capability gap could change exposure by 2030.</p><Link href="/lab#career-scenario" className="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-strong">Open the Future Lab →</Link></section>
          <section><h3 className="font-display text-2xl font-semibold">04 / What it means for you</h3><p className="mt-3">Pick one recurring task you do each week. Experiment with AI assistance, define what a good result looks like, and document where it fails. Build the ability to evaluate the work, not just generate it. That is a practical starting point regardless of which adoption scenario comes true.</p></section>
          <section className="border-t border-line pt-6"><h3 className="font-display text-xl font-semibold">Further reading</h3><p className="mt-2">Explore the underlying questions of <Link href="/research/learning-and-self-improvement" className="text-accent underline">AI learning and self-improvement</Link>, <Link href="/research/autonomy-governance" className="text-accent underline">meaningful oversight</Link> and <Link href="/essays/the-verification-gap.pdf" className="text-accent underline">the verification gap</Link>.</p><p className="mt-3 text-sm text-muted">Editorial perspective, not an empirical forecast. The scenario assumptions are explained alongside the experiment.</p></section>
        </div>
      </article>
      <section className="mx-auto mt-14 max-w-3xl rounded-3xl border border-line bg-surface p-6 sm:p-9">
        <h2 className="font-display text-3xl font-semibold text-ink">Keep exploring</h2>
        <p className="mt-3 leading-relaxed text-muted">Get the free First Build guide and receive new builds as they are published. Unsubscribe anytime.</p>
        <div className="mt-5"><SubscribeForm source="home-band" /></div>
      </section>
    </Container>
  );
}
