import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro, Pill, TONE_TEXT } from "@/components/ui";
import { Reveal, HoverLift } from "@/components/motion";
import { BrowserFrame } from "@/components/browser-frame";
import { PhoneShowcase } from "@/components/phone-frame";
import { cn } from "@/lib/cn";
import { SOCIAL_LINKS } from "@/lib/nav";
import { PROJECTS } from "@/content/projects";
import type { Tone } from "@/components/ui";

export const metadata: Metadata = pageMetadata("/projects", {
  title: "Projects",
  description:
    "AI products and experiments by Mubien, with case studies covering the problem, product decisions, limitations, and next tests.",
});

const LEFT_BAR: Record<Tone, string> = {
  accent: "before:bg-accent",
  mint: "before:bg-mint",
  flame: "before:bg-flame",
  grape: "before:bg-grape",
  gold: "before:bg-gold",
};

export default function ProjectsPage() {
  const orderedProjects = [
    ...PROJECTS.filter((project) => project.slug === "agent-team"),
    ...PROJECTS.filter((project) => project.slug === "ai-launch-review"),
    ...PROJECTS.filter((project) => project.slug === "ai-governance-agent"),
    ...PROJECTS.filter((project) => project.slug === "fable"),
    ...PROJECTS.filter((project) => project.slug === "northbound-notes"),
    ...PROJECTS.filter(
      (project) =>
        !["agent-team", "ai-launch-review", "ai-governance-agent", "fable", "northbound-notes"].includes(project.slug)
    ),
  ];

  return (
    <Container className="py-16 sm:py-20">
      <PageIntro eyebrow="Selected builds" title="What I’m building." tone="flame">
        I use small products to examine practical questions about AI: where it
        helps, where the surrounding experience matters, and what evidence is
        needed before trusting the result. The case studies show the decisions,
        limitations, and next tests behind the strongest work.
      </PageIntro>

      <p className="mt-5 leading-relaxed text-ink">
        Want to go deeper?{" "}
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
        >
          See my AI skills and code on GitHub ↗
        </a>
      </p>

      <nav aria-label="Builds and experiments" className="mt-5 flex flex-wrap gap-3">
        <Link href="#products" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">Products &amp; tools</Link>
        <Link href="/lab" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">Future Lab experiments →</Link>
      </nav>

      <div id="products" className="mt-14 scroll-mt-24 space-y-6">
        {orderedProjects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 0.05}>
            <HoverLift>
              <article
                className={cn(
                  "relative overflow-hidden rounded-3xl border border-line bg-surface",
                  "before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-1.5 before:content-['']",
                  LEFT_BAR[project.tone],
                  project.image && "lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                )}
              >
                {project.image ? (
                  <div className="min-w-0 lg:flex lg:items-center lg:border-r lg:border-line lg:bg-sunken/40">
                    <div className="w-full">
                      {project.frame === "phone" ? (
                        <PhoneShowcase
                          src={project.image}
                          video={project.video}
                          alt={`${project.name} screenshot`}
                          label={project.imageNote}
                        />
                      ) : (
                        <BrowserFrame
                          src={project.image}
                          alt={`${project.name} screenshot`}
                          label={project.liveLabel}
                          sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 45vw, 620px"
                        />
                      )}
                    </div>
                  </div>
                ) : null}
                <div className="flex min-w-0 flex-col gap-6 p-7 sm:p-9">
                  <div>
                    <span
                      className={cn(
                        "font-display text-sm font-semibold",
                        TONE_TEXT[project.tone]
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="mt-2 flex items-center gap-3">
                      <h2 className="font-display text-2xl text-ink">
                        {project.name}
                      </h2>
                    </div>
                    <p
                      className={cn(
                        "mt-2 text-sm font-medium",
                        TONE_TEXT[project.tone]
                      )}
                    >
                      {project.tagline}
                    </p>
                    <div className="mt-4">
                      <Pill tone={project.tone}>{project.status}</Pill>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-sunken px-2 py-0.5 font-mono text-xs text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "mt-4 inline-block text-sm font-medium hover:underline",
                          TONE_TEXT[project.tone]
                        )}
                      >
                        {project.liveLabel} ↗
                      </a>
                    ) : null}
                    {project.internalUrl ? (
                      <Link
                        href={project.internalUrl}
                        className={cn(
                          "mt-4 inline-block text-sm font-medium hover:underline",
                          TONE_TEXT[project.tone]
                        )}
                      >
                        {project.liveLabel ?? "Open the project"} →
                      </Link>
                    ) : null}
                    {project.caseStudy ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className={cn(
                          "mt-4 inline-block text-sm font-medium hover:underline",
                          (project.liveUrl || project.internalUrl) && "ml-4",
                          TONE_TEXT[project.tone]
                        )}
                      >
                        Read case study →
                      </Link>
                    ) : null}
                  </div>

                  <div className="flex-1 space-y-5 border-t border-line pt-6">
                    <Detail label="What it is">{project.what}</Detail>
                    <Detail label="Why I built it">{project.why}</Detail>
                    <Detail label="What it taught me">{project.lessons}</Detail>
                  </div>
                </div>
              </article>
            </HoverLift>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </h3>
      <p className="prose-scale-sm mt-1.5 leading-relaxed text-ink/85">{children}</p>
    </div>
  );
}
