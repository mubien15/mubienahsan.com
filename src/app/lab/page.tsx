import Link from "next/link";
import { Container } from "@/components/container";
import { CareerScenario } from "@/components/career-scenario";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/lab", {
  title: "Future Lab",
  description: "Explore possible futures through interactive experiments on AI, work, technology and risk.",
});

export default function FutureLab() {
  return (
    <Container className="py-10 sm:py-16">
      <section className="brand-hero relative isolate overflow-hidden rounded-3xl bg-[#081a35] p-7 text-white sm:p-12">
        <div aria-hidden className="brand-hero-light pointer-events-none absolute inset-0 -z-10" />
        <p className="brand-enter text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Understand · Experience · Adapt</p>
        <h1 className="brand-phrase brand-delay-1 font-display mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">The Future Lab<span className="text-[#f28b54]">.</span></h1>
        <p className="brand-enter brand-delay-3 mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">A place to test ideas about a changing world. Instead of simply reading about possible futures, change the assumptions and explore the consequences yourself.</p>
      </section>
      <nav aria-label="Future Lab topics" className="mt-5 flex flex-wrap gap-3"><Link href="#career-scenario" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">Experiments</Link><Link href="/projects" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Projects &amp; tools →</Link></nav>
      <section id="career-scenario" className="mt-12 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Experiment 001 / Future of work</p>
        <h2 className="font-display mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Your profession in 2030</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">Explore how AI could reshape 22 occupational groups, from finance and technology to healthcare, education, skilled trades and service work. Choose your field, pick how widely you think AI will be used by 2030, and see what that could mean for your work.</p>
        <div className="mt-8"><CareerScenario /></div>
        <div className="mt-6 rounded-xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
          <h3 className="font-semibold text-ink">How to interpret the experiment</h3>
          <p className="mt-2">The historical baseline is an approximate visual transcription of Figure 2 in the March 5, 2026 paper by Maxim Massenkoff and Peter McCrory at Anthropic, rounded to five percentage points except for figures explicitly stated in the paper. The underlying study combines US O*NET occupations, theoretical LLM task exposure and Claude usage data. Observed exposure is a weighted measure of qualifying professional usage, not a survey of all employers or AI products. The four adoption scenarios are editorial assumptions, not forecasts from Anthropic. Slow, moderate, rapid and widespread close 25%, 50%, 85% and 100% of the difference between observed exposure and theoretical coverage, respectively. The calculation keeps the 2026 capability estimate fixed; it does not model future technical advances.</p>
          <p className="mt-3">Exposure is not a probability of job loss, and low LLM exposure does not mean protection from robotics or other automation. Category averages are not personal risk scores. Task examples and preparation suggestions are editorial, not findings of the study.</p>
          <p className="mt-3"><a href="https://www.anthropic.com/research/labor-market-impacts" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">Source: Labor market impacts of AI — Figure 2 (March 2026) ↗</a></p>
        </div>
      </section>
      <section className="brand-scroll-in mt-14">
        <h2 className="font-display text-3xl font-semibold text-ink">More experiments to explore</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            ["/agents#permission-test", "The permission test", "Explore the boundaries of AI agent authority and human approval."],
            ["/research/autonomy-governance", "The oversight threshold", "Explore when human oversight stops being a meaningful safeguard."],
            ["/launch-review", "AI product launch review", "Work through the risks and evidence needed for a responsible AI launch."],
            ["/projects/fable", "Fable", "Explore a different way to practise difficult conversations."],
          ].map(([href, title, description]) => <Link key={href} href={href} className="brand-flow-card rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent"><h3 className="font-display text-xl font-semibold text-ink">{title}</h3><p className="mt-2 leading-relaxed text-muted">{description}</p><span className="mt-4 inline-block text-sm font-medium text-accent">Explore →</span></Link>)}
        </div>
      </section>
      <div className="mt-10 flex flex-wrap gap-5 text-sm font-medium text-accent"><Link href="/frozentruth">Read Frozen Truth →</Link><Link href="/research">Explore the research →</Link><Link href="/courses">Build your AI skills →</Link></div>
    </Container>
  );
}
