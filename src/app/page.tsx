import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Eyebrow, CtaLink } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { SubscribeForm } from "@/components/subscribe-form";
import { BrandFilm } from "@/components/brand-film";
import { TopicGrid, EditionArtwork, ResourceList, ReaderQuestion } from "@/components/editorial";
import { EDITIONS, RESOURCES } from "@/content/editorial";

export const metadata = pageMetadata("/", {
  title: { absolute: "Mubien · clarity for what comes next" },
  description: "Independent research, hands-on AI experiments and practical guides to help you make sense of AI and build useful things with confidence.",
});

// Deterministic flakes keep the first render stable, with no client-side
// random numbers, timers or animation library.
const heroSnowflakes = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37 + 7) % 97 + 1}%`,
  "--snow-size": `${1.6 + ((i * 11) % 10) / 4}px`,
  "--snow-opacity": 0.28 + ((i * 7) % 10) / 20,
  "--snow-duration": `${18 + (i * 11) % 17}s`,
  "--snow-delay": `-${3 + (i * 13) % 37}s`,
  "--snow-drift": `${((i * 19) % 61) - 30}px`,
}));

export default function Home() {
  const [latest, ...earlier] = EDITIONS;
  return (
    <>
      {/* Editorial hero */}
      <Container className="pt-8 sm:pt-12">
        <section className="winter-hero relative isolate overflow-hidden rounded-[2rem] border border-blue-900 bg-[#081a35] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#24589c_0%,transparent_65%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(#93c5fd_1px,transparent_1px),linear-gradient(90deg,#93c5fd_1px,transparent_1px)] [background-size:44px_44px]" />
          <div aria-hidden="true" className="hero-snowfall">
            {heroSnowflakes.map((style, i) => (
              <span className="hero-snowflake" key={i} style={style as CSSProperties} />
            ))}
          </div>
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
                <Link href="#frozen-truth-signup" className="winter-cta rounded-full bg-orange px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Subscribe to Frozen Truth →</Link>
                <Link href="#start-here" className="rounded-full border border-blue-300/60 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10">Start here</Link>
              </div>
            </div>
            <div className="space-y-4">
              <section id="frozen-truth-signup" aria-labelledby="home-newsletter-title" className="scroll-mt-28 rounded-2xl border border-orange bg-surface p-5 text-ink shadow-xl sm:p-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong"><span aria-hidden className="h-2 w-2 rounded-full bg-orange" /> Free newsletter</p>
                <h2 id="home-newsletter-title" className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#081a35] sm:text-4xl">Frozen Truth<span className="text-orange">.</span></h2>
                <p className="mt-1 text-xs font-medium text-muted">by Mubien Ahsan</p>
                <p className="font-display mt-4 text-lg font-semibold leading-snug text-[#081a35]">Get better at working with AI.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">I share what I learn from building with AI, practical frameworks you can use and research-backed perspectives on work and society. Full letters are free, by email.</p>
                <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" className="mt-5" />
                <p className="mt-3 text-xs leading-relaxed text-muted">Free to read. Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" className="underline underline-offset-2">Privacy</Link></p>
                <Link href="/frozentruth#archive" className="mt-4 inline-block text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">Explore letter previews →</Link>
              </section>
              <div className="rounded-2xl border border-blue-300/25 bg-white/5 p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-full border border-blue-300/40 sm:w-28"><Image src="/images/mubien-portrait-2026.jpg" alt="Mubien Ahsan" fill sizes="(min-width: 640px) 112px, 96px" className="object-cover object-top" /></div>
                <div><p className="font-display text-xl font-semibold">Mubien Ahsan</p><p className="mt-1 text-xs text-blue-200">AI builder &amp; writer</p></div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/85">I work in risk consulting and lead AI initiatives at a Big Four firm.</p>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/85">Outside of work, I build my own AI projects and pursue independent research. This is where I share those projects, what I learn, and the questions I&apos;m still working through.</p>
              <Link href="/about" className="mt-4 inline-block text-sm font-medium text-blue-200 underline underline-offset-4">More about me →</Link>
            </div>
            </div>
          </div>
        </section>
      </Container>

      <Container className="pt-10 sm:pt-14">
        <section aria-labelledby="mission-title">
          <div className="mb-5"><Eyebrow tone="accent">My mission</Eyebrow><h2 id="mission-title" className="font-display mt-2 text-balance text-3xl tracking-tight text-ink sm:text-4xl">Bringing calm to the noisiest topic of our time</h2><p className="mt-2 text-balance text-muted">The story behind why I build, research and write about AI.</p></div>
          <BrandFilm />
        </section>
      </Container>

      <Container className="pt-10 sm:pt-14">
        <section aria-labelledby="latest-title">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><Eyebrow tone="accent">Frozen Truth</Eyebrow><h2 id="latest-title" className="font-display mt-2 text-3xl tracking-tight text-ink sm:text-4xl">Latest writing</h2></div><Link href="/frozentruth#archive" className="text-sm font-semibold text-accent">All letter previews →</Link></div>
          <Reveal><article className="grid gap-6 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Link href={latest.href} aria-label={(latest.open ? "Read the full letter: " : "Read the preview: ") + latest.title}><EditionArtwork edition={latest} /></Link>
            <div><p className="text-xs font-semibold uppercase tracking-widest text-accent">Latest · {latest.meta}</p><h3 className="font-display mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl"><Link href={latest.href} className="hover:text-accent">{latest.title}</Link></h3><p className="mt-4 leading-relaxed text-muted">{latest.subtitle}</p><p className="mt-4 text-sm text-muted">{latest.open ? "Open to everyone · New letters arrive by email" : "Public preview · Full letter delivered by email"}</p><Link href={latest.href} className="mt-5 inline-block text-sm font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4">{latest.open ? "Read the full letter →" : "Read the preview →"}</Link><Link href="/playbooks/ai-skill-canvas" className="mt-3 block text-sm font-semibold text-accent hover:underline">Download the AI Skill Canvas →</Link></div>
          </article></Reveal>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{earlier.map(edition => <Link key={edition.id} href={edition.href} className="group flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 hover:border-orange"><div className="w-24 shrink-0 sm:w-28"><EditionArtwork edition={edition} /></div><div><p className="text-xs text-muted">{edition.meta.split(" · ").slice(0, 2).join(" · ")}</p><h3 className="font-display mt-2 text-lg leading-tight text-ink sm:text-xl">{edition.title}</h3><span className="mt-3 inline-block text-xs font-semibold text-accent">{edition.open ? "Read the full letter →" : "Read the preview →"}</span></div></Link>)}</div>
        </section>
      </Container>
      <Container className="pt-10 sm:pt-14">
        <section id="start-here" className="scroll-mt-24"><h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">Start here</h2><p className="mb-5 mt-2 text-muted">What do you want to get better at?</p><TopicGrid /></section>
      </Container>
      <Container className="pt-10 sm:pt-14">
        <section id="playbooks" className="scroll-mt-24"><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><Eyebrow tone="mint">Practical AI</Eyebrow><h2 className="font-display mt-2 text-3xl text-ink sm:text-4xl">Playbooks for real work</h2><p className="mt-2 text-muted">Simple approaches, examples and templates you can adapt today.</p></div><Link href="/playbooks" className="text-sm font-semibold text-accent">All playbooks →</Link></div><div className="grid gap-4 sm:grid-cols-3">{RESOURCES.filter(resource => resource.kind === "Playbook").map(resource => <Link key={resource.href} href={resource.href} className="group rounded-2xl border border-line bg-surface p-6 hover:border-orange"><h3 className="font-display text-xl leading-tight text-ink">{resource.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{resource.description}</p><span className="mt-4 inline-block text-sm font-semibold text-accent">Read the playbook →</span></Link>)}</div></section>
      </Container>
      {/* Free guide — email capture */}
      <Container className="pt-10 sm:pt-12">
        <Reveal>
          <div id="first-build" className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-accent-soft p-8 sm:p-12">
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
                  You&apos;ll need a paid Claude plan to run it.
                </p>
              </div>

              <div>
                <SubscribeForm source="home-band" />
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  You can download it right away, and I&apos;ll email you a copy.
                  Unsubscribe from the newsletter anytime.{" "}
                  <Link href="/legal#mail" className="underline underline-offset-2">Privacy</Link>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>


      <Container className="pt-10 sm:pt-14">
        <section id="flagship-research" className="scroll-mt-24">
          <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">Explore deeper</h2><p className="mb-5 mt-2 text-muted">Research, interactive experiments and things I have built.</p>
          <ResourceList resources={RESOURCES.filter(resource => ["/agents", "/lab#career-scenario", "/launch-review", "/projects/fable"].includes(resource.href))} />
          <div className="mt-5 flex flex-wrap gap-3"><CtaLink href="/research" variant="secondary">All research →</CtaLink><CtaLink href="/projects" variant="secondary">All builds →</CtaLink><CtaLink href="/courses" variant="secondary">Free courses →</CtaLink><CtaLink href="/ai-workshop" variant="secondary">AI Workshop →</CtaLink><CtaLink href="/launch-review/execution-kit" variant="secondary">Launch review execution kit →</CtaLink></div>
        </section>
      </Container>
      <Container className="py-10 sm:py-14"><ReaderQuestion /></Container>
    </>
  );
}
