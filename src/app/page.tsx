import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { CtaLink, Eyebrow, Pill, type Tone } from "@/components/ui";
import { Reveal, Stagger, StaggerItem, HoverLift } from "@/components/motion";
import { BrowserFrame } from "@/components/browser-frame";
import { PhoneShowcase } from "@/components/phone-frame";
import { SubscribeForm } from "@/components/subscribe-form";
import { cn } from "@/lib/cn";
import { PROJECTS } from "@/content/projects";
import { AGENTS_FEATURE } from "@/content/agents";

export const metadata = pageMetadata("/", {
  title: { absolute: "Mubien · clarity for what comes next" },
  description: "Independent research, hands-on AI experiments and practical guides to help you make sense of AI and build useful things with confidence.",
});

const TONE_BAR: Record<Tone, string> = {
  accent: "before:bg-accent",
  mint: "before:bg-mint",
  flame: "before:bg-flame",
  grape: "before:bg-grape",
  gold: "before:bg-gold",
};
const TONE_TXT: Record<Tone, string> = {
  accent: "text-accent",
  mint: "text-mint",
  flame: "text-flame",
  grape: "text-grape",
  gold: "text-gold",
};

export default function Home() {
  const featuredProjects = [
    PROJECTS.find((project) => project.slug === "ai-launch-review"),
    PROJECTS.find((project) => project.slug === "ai-governance-agent"),
    PROJECTS.find((project) => project.slug === "fable"),
  ].filter((project): project is (typeof PROJECTS)[number] => Boolean(project));

  return (
    <>
      {/* Editorial hero */}
      <Container className="pt-8 sm:pt-12">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-blue-900 bg-[#081a35] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#24589c_0%,transparent_65%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(#93c5fd_1px,transparent_1px),linear-gradient(90deg,#93c5fd_1px,transparent_1px)] [background-size:44px_44px]" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200"><span className="h-2 w-2 rounded-full bg-orange" /> Clarity for what comes next</p>
              <h1 className="font-display mt-6 max-w-[16ch] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Make sense of AI. <span className="text-orange">Build with confidence.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100/90">
                I share independent research, hands-on experiments and practical guides to help you understand AI, build useful things with it, and make better decisions about when to trust it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#frozen-truth-signup" className="rounded-full bg-orange px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Subscribe to Frozen Truth →</Link>
                <Link href="#start-here" className="rounded-full border border-blue-300/60 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10">Explore my work</Link>
              </div>
            </div>
            <div className="space-y-4">
              <section id="frozen-truth-signup" aria-labelledby="home-newsletter-title" className="scroll-mt-28 rounded-2xl border border-orange bg-surface p-5 text-ink shadow-xl sm:p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong"><span aria-hidden className="h-2 w-2 rounded-full bg-orange" /> Free newsletter</p>
                <h2 id="home-newsletter-title" className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#081a35] sm:text-4xl">Frozen Truth<span className="text-orange">.</span></h2>
                <p className="mt-1 text-xs font-medium text-muted">by Mubien Ahsan</p>
                <p className="font-display mt-4 text-lg font-semibold leading-snug text-[#081a35]">Clarity for what comes next.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">Independent, research-backed perspectives on technology, economics, risk and society. Full editions are exclusively for email subscribers.</p>
                <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
                <p className="mt-3 text-xs leading-relaxed text-muted">Free to read. Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" className="underline underline-offset-2">Privacy</Link></p>
                <Link href="/frozentruth#archive" className="mt-4 inline-block text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Explore edition previews →</Link>
              </section>
              <div className="rounded-2xl border border-blue-300/25 bg-white/5 p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="relative aspect-square w-16 shrink-0 overflow-hidden rounded-full border border-blue-300/40 sm:w-20"><Image src="/images/mubien-portrait.webp" alt="Mubien Ahsan" fill sizes="80px" className="object-cover" /></div>
                <div><p className="font-display text-xl font-semibold">Mubien Ahsan</p><p className="mt-1 text-xs text-blue-200">AI builder &amp; writer</p></div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/85">I work in risk consulting and lead AI initiatives at a Big Four firm. Here I share what I build, what I learn, and the questions I&apos;m still working through.</p>
              <Link href="/about" className="mt-4 inline-block text-sm font-medium text-blue-200 underline underline-offset-4">More about me →</Link>
            </div>
            </div>
          </div>
        </section>
      </Container>

      <Container className="pt-10 sm:pt-14">
        <h2 id="start-here" className="font-display mb-5 scroll-mt-24 text-3xl tracking-tight text-ink sm:text-4xl">Start here</h2>
        <section aria-labelledby="start-here" className="grid gap-5 lg:grid-cols-2">
          <Link href="/frozentruth#issue-003" className="group flex flex-col justify-between rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-orange sm:p-10">
            <div><span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-orange" />Frozen Truth / Issue 003</span>
              <h3 className="font-display mt-4 text-3xl leading-tight text-ink">2027: A world struggling to keep up</h3>
              <p className="mt-4 leading-relaxed text-muted">How might accelerating AI, cyber risks and voice-first technology change the way we work and live in 2027?</p>
            </div>
            <span className="mt-8 text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Explore the preview →</span>
          </Link>
          <Link href="/lab#career-scenario" className="group rounded-3xl border border-blue-200 bg-surface p-7 transition-colors hover:border-accent sm:p-10">
            <Eyebrow tone="accent">Interactive experiment</Eyebrow>
            <h3 className="font-display mt-4 text-3xl leading-tight text-ink sm:text-4xl">Your profession in 2030</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted">Explore 22 occupational groups, compare AI capability with observed exposure, and test your own 2030 adoption scenario.</p>
            <span className="mt-5 inline-block text-sm font-semibold text-accent">Run the experiment →</span>
          </Link>
        </section>
      </Container>

      {/* Free guide — email capture */}
      <Container className="pt-10 sm:pt-12">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-accent-soft p-8 sm:p-12">
            <div
              aria-hidden
              className="glow glow-gold animate-drift absolute -left-32 -bottom-40 h-[26rem] w-[26rem] rounded-full"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <div>
                <Eyebrow tone="accent">Free guide</Eyebrow>
                <h2 className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">
                  Build a morning brief that writes itself
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/70">
                  <span className="font-medium text-ink">The First Build</span>{" "}
                  is the whole thing: the actual instructions I use, every
                  decision behind them, and the parts I got wrong. No code, and
                  you can have it running by the end of an evening.
                </p>
              </div>

              <div>
                <SubscribeForm source="home-band" />
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  I&apos;ll send it straight to your inbox, plus new builds as I
                  publish them. Free, always — unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Flagship research */}
      <Container className="pt-10 sm:pt-12">
        <Reveal>
          <div
            id="flagship-research"
            className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-grape-soft p-7 sm:p-10 lg:p-12"
          >
            <div
              aria-hidden
              className="glow glow-mint animate-drift absolute -bottom-44 -right-36 h-[30rem] w-[30rem] rounded-full opacity-50"
            />
            <div className="relative">
              <Eyebrow tone="grape">Flagship research</Eyebrow>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
                    When can we trust AI to act?
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink/70">
                    Research into AI agents, autonomy and the evidence we need to trust their decisions.
                  </p>
                </div>
                <Link
                  href="/research"
                  className="text-sm font-medium text-grape hover:underline"
                >
                  All research →
                </Link>
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-[1.45fr_0.85fr]">
                <Link
                  href="/agents#permission-test"
                  className="group flex flex-col justify-between rounded-3xl border border-grape/30 bg-surface p-6 transition-colors hover:border-grape/75 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Pill tone="grape">Interactive framework</Pill>
                    </div>
                    <h3 className="font-display mt-5 text-3xl leading-tight text-ink group-hover:text-grape sm:text-4xl">
                      {AGENTS_FEATURE.title}
                    </h3>
                    <p className="mt-4 text-lg font-medium leading-relaxed text-grape">
                      {AGENTS_FEATURE.question}
                    </p>
                    <p className="mt-4 leading-relaxed text-ink/75">
                      {AGENTS_FEATURE.summary}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-line pt-5">
                    <span className="text-sm font-medium text-grape transition-transform group-hover:translate-x-1">
                      {AGENTS_FEATURE.cta} →
                    </span>
                  </div>
                </Link>

                <div className="rounded-3xl border border-grape/20 bg-surface/65 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    More research
                  </p>
                  <div className="mt-3 divide-y divide-line">
                    <ResearchLink
                      href="/research/autonomy-governance"
                      kind="Framework"
                      title="The Oversight Threshold"
                      body="When does human review become a signature rather than a safeguard?"
                    />
                    <ResearchLink
                      href="/research/learning-and-self-improvement"
                      kind="Explainer"
                      title="When AI ‘learns’"
                      body="Context, memory, training, and recursive self-improvement untangled."
                    />
                    <ResearchLink
                      href="/essays/the-verification-gap.pdf"
                      kind="Essay"
                      title="The Verification Gap"
                      body="What would count as evidence that an AI system deserves trust?"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Selected builds */}
      <Container className="py-16">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-orange" />Selected builds</span>
            <h2 className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">
              What I’m building
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-ink underline decoration-orange decoration-2 underline-offset-4"
          >
            All projects →
          </Link>
        </Reveal>
        <Stagger className="grid gap-4 md:grid-cols-3" inView>
          {featuredProjects.map((project) => (
            <StaggerItem key={project.slug}>
              <HoverLift className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface",
                    "before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-1 before:content-['']",
                    TONE_BAR[project.tone]
                  )}
                >
                  {project.image ? (
                    project.frame === "phone" ? (
                      <PhoneShowcase
                        src={project.image}
                        alt={`${project.name} screenshot`}
                        peek
                      />
                    ) : (
                      <BrowserFrame
                        src={project.image}
                        alt={`${project.name} screenshot`}
                        label={project.liveLabel}
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    )
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl text-ink">
                        {project.name}
                      </h3>
                      <Pill tone={project.tone}>{project.status}</Pill>
                    </div>
                    <p className={cn("mt-2 text-sm font-medium", TONE_TXT[project.tone])}>
                      {project.tagline}
                    </p>
                    <p className="prose-scale-sm mt-3 flex-1 leading-relaxed text-ink/85">
                      {project.what}
                    </p>
                    {project.internalUrl ? (
                      <Link
                        href={project.internalUrl}
                        className={cn("mt-4 text-sm font-medium hover:underline", TONE_TXT[project.tone])}
                      >
                        Try the interactive product →
                      </Link>
                    ) : project.caseStudy ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className={cn("mt-4 text-sm font-medium hover:underline", TONE_TXT[project.tone])}
                      >
                        Read the case study →
                      </Link>
                    ) : null}
                  </div>
                </div>
              </HoverLift>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
          <Link href="/lab" className="text-accent hover:underline">Explore interactive experiments →</Link>
          <Link href="/launch-review/execution-kit" className="text-accent hover:underline">AI Product Launch Execution Kit →</Link>
        </div>
      </Container>

      {/* Practical learning */}
      <Container className="pb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-accent-soft p-8 sm:p-12">
            <div
              aria-hidden
              className="glow glow-mint animate-drift absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full"
            />
            <div className="relative">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                <Eyebrow tone="accent">Practical learning</Eyebrow>
                <h2 className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">
                    Learn to use and build with AI
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/70">
                    Free beginner-friendly courses on prompting, responsible delegation and building your first app. Learn at your own pace, or bring a real problem to an individual workshop.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <CtaLink href="/courses" tone="accent">Explore free courses</CtaLink>
                  <CtaLink href="/ai-workshop" variant="secondary">AI Workshop</CtaLink>
                </div>
              </div>

            </div>
          </div>
        </Reveal>
      </Container>

    </>
  );
}

function ResearchLink({
  href,
  kind,
  title,
  body,
}: {
  href: string;
  kind: string;
  title: string;
  body: string;
}) {
  return (
    <Link href={href} className="group block py-5 first:pt-3 last:pb-2">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-grape">
        {kind}
      </span>
      <span className="font-display mt-1 block text-lg leading-snug text-ink group-hover:text-grape">
        {title}
      </span>
      <span className="mt-1.5 block text-sm leading-relaxed text-ink/70">
        {body}
      </span>
    </Link>
  );
}
