import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CtaLink, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/lib/nav";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata: Metadata = pageMetadata("/about", {
  title: "About Mubien",
  description:
    "Meet Mubien Ahsan: a Toronto-based risk professional, AI builder and writer sharing independent research, practical experiments and lessons from building with AI.",
});

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <Reveal>
        <header className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div
            aria-hidden
            className="glow glow-gold absolute -right-56 -top-64 h-[34rem] w-[34rem] rounded-full opacity-60"
          />
          <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr] lg:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1.5fr)] lg:gap-16">
            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-3xl border border-line shadow-sm sm:w-52 lg:w-60"><Image src="/images/mubien-portrait-2026.jpg" alt="Mubien Ahsan" fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 176px" className="object-cover object-top" /></div>
            <div>
              <Eyebrow tone="gold">About · Mubien</Eyebrow>
              <h1 className="font-display mt-4 max-w-4xl text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Hi, I&apos;m Mubien.
              </h1>
              <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-muted">
                I grew up in Germany and now live in Toronto. I work in risk consulting and lead AI initiatives at a Big Four firm.
              </p>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-muted">
                Outside of work, I build my own AI projects, write about what I&apos;m learning, and explore how technology is changing the way we work. This website and the projects I share here are entirely independent of my employer.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaLink href="/frozentruth" tone="gold">
                  Read Frozen Truth
                </CtaLink>
                <CtaLink href="/projects" variant="secondary">
                  See what I&apos;ve built
                </CtaLink>
              </div>
            </div>
          </div>
        </header>
      </Reveal>

      <section className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <Eyebrow tone="gold">My story</Eyebrow>
          <h2 className="font-display mt-3 text-3xl leading-tight text-ink sm:text-4xl">
            I&apos;ve always been curious about how things work.
          </h2>
        </Reveal>
        <div className="space-y-5 text-[1.05rem] leading-8 text-ink/85 lg:text-lg">
          <Reveal>
            <p>
              Growing up in Germany, I was the teenager who built his own computer piece by piece.
              I wanted to understand what was happening underneath the screen, not just what I could
              do with it. That curiosity never really went away.
            </p>
          </Reveal>
          <Reveal>
            <p>
              I ended up studying business law and building a career in financial services and risk
              consulting in Frankfurt before moving to Canada in 2023. It taught me to look closely at
              how decisions are made, what can go wrong, and what evidence we need to know something works.
            </p>
          </Reveal>
          <Reveal>
            <p>
              AI brought those two worlds together for me. I can take an idea that would once have stayed
              in my notebook and turn it into something real. That&apos;s how a daily morning briefing,
              a communication coach called <Link href="/projects/fable" className="text-accent-strong underline underline-offset-4">Fable</Link>,
              and an AI governance tool came to life. Building them has taught me just as much about
              what AI struggles with as what it makes possible.
            </p>
          </Reveal>
          <Reveal>
            <p>
              What I enjoy most is learning something difficult, making sense of it, and sharing it in
              a way that helps someone else. Moving between Germany and Canada has also reminded me
              that there is rarely only one way to look at a problem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pt-14 sm:pt-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-grape-soft p-7 sm:p-10 lg:p-12">
            <div aria-hidden className="glow glow-mint absolute -bottom-52 -right-40 h-[30rem] w-[30rem] rounded-full opacity-45" />
            <div className="relative grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
              <div>
                <Eyebrow tone="grape">Why I started this website</Eyebrow>
                <h2 className="font-display mt-3 text-3xl leading-tight text-ink sm:text-4xl">
                  A little clarity in a noisy field.
                </h2>
              </div>
              <div className="space-y-5 text-lg leading-relaxed text-ink/75">
                <p>
                  There is no shortage of news about AI. What I find more useful is taking the time
                  to understand an idea, trying it out, and explaining what it actually means for us.
                  I started this website to do exactly that.
                </p>
                <p>
                  You&apos;ll find research, working experiments, and practical guides here. I try to
                  share the evidence behind my conclusions, the mistakes I make along the way, and the
                  questions I don&apos;t have answers to yet. Everything published here is personal and independent.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="grid gap-5 pt-20 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="h-full rounded-3xl border border-blue-200 bg-surface p-7 sm:p-9">
            <Eyebrow tone="accent">Explore my work</Eyebrow>
            <h2 className="font-display mt-4 text-3xl leading-tight tracking-tight text-ink">
              Find something useful.
            </h2>
            <div className="mt-5 divide-y divide-line">
              <Link href="/research" className="block py-4 first:pt-0 hover:text-accent">
                <h3 className="font-display text-xl font-semibold text-ink">Research</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">Go deeper into AI, risk, autonomy and trust.</p>
              </Link>
              <Link href="/projects" className="block py-4 hover:text-accent">
                <h3 className="font-display text-xl font-semibold text-ink">Builds &amp; experiments</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">See what I&apos;ve built and what I learned along the way.</p>
              </Link>
              <Link href="/courses" className="block py-4 last:pb-0 hover:text-accent">
                <h3 className="font-display text-xl font-semibold text-ink">Learn</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">Free AI guides and practical workshops.</p>
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-blue-900 bg-[#081a35] p-7 text-white sm:p-9">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#24589c_0%,transparent_70%)]" />
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.17em] text-blue-200"><span aria-hidden className="h-2 w-2 rounded-full bg-[#f28b54]" /> Continue the conversation</p>
            <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Frozen Truth<span className="text-[#f28b54]">.</span>
            </h2>
            <p className="mt-2 text-xs font-medium text-blue-200">by Mubien Ahsan</p>
            <p className="font-display mt-5 text-xl font-semibold text-white sm:text-2xl">Clarity for what comes next.</p>
            <p className="mt-3 max-w-xl leading-relaxed text-blue-100">
              I started Frozen Truth to help people get better at working with AI.
              I share what I learn from building, practical frameworks you can
              apply, and research-backed perspectives on the future of work and society.
              Complete letters are free, by email.
            </p>
            <div className="mt-6 rounded-2xl border border-blue-200/60 bg-[#edf4fc] p-4 text-ink sm:p-5">
              <SubscribeForm source="frozen-truth" submitLabel="Subscribe free" />
              <p className="mt-3 text-xs leading-relaxed text-muted">Free to read. Confirm by email. Unsubscribe anytime. <Link href="/legal#mail" className="underline underline-offset-2">Privacy</Link></p>
            </div>
            <Link href="/frozentruth#archive" className="mt-4 text-sm font-semibold text-blue-200 hover:underline">Explore letter previews →</Link>
            <div className="mt-auto pt-7">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-blue-300/25 pt-5 text-sm text-blue-100">
                <span>Prefer a direct conversation?</span>
                <a href="mailto:hello@mubienahsan.com" className="font-semibold text-blue-200 underline underline-offset-4">Email me</a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-200 underline underline-offset-4">Connect on LinkedIn</a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-200 underline underline-offset-4">See my work on GitHub</a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </Container>
  );
}
