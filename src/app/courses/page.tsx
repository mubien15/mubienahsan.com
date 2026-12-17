import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { CourseQuiz, CourseQuizFallback } from "@/components/course-quiz";
import { PageIntro, Pill, TONE_TEXT } from "@/components/ui";
import { Reveal, HoverLift } from "@/components/motion";
import { cn } from "@/lib/cn";
import { COURSES } from "@/content/courses";
import type { Tone } from "@/components/ui";

export const metadata: Metadata = pageMetadata("/courses", {
  title: "Learn",
  description:
    "Free practical guides on using AI deliberately, evaluating its output, and turning an idea into a working product.",
});

const LEFT_BAR: Record<Tone, string> = {
  accent: "before:bg-accent",
  mint: "before:bg-mint",
  flame: "before:bg-flame",
  grape: "before:bg-grape",
  gold: "before:bg-gold",
};

export default function CoursesPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro
        eyebrow="Practical learning"
        title="Use AI with more intention."
        tone="mint"
      >
        These guides move from effective use to careful judgment and then to
        building. They are written in plain language, but the standard is not
        basic: understand the task, examine the output, and know what still
        needs a human decision.
      </PageIntro>

      <nav aria-label="Learning topics" className="mt-5 flex flex-wrap gap-3"><Link href="#guides" className="rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent-strong">AI courses</Link><Link href="/ai-workshop" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent">AI Workshop →</Link></nav>

      <div className="mt-6 rounded-3xl border border-accent/25 bg-accent-soft/50 p-6 sm:p-8">
        <h2 className="font-display text-2xl text-ink">Bring a real problem. Build with AI.</h2>
        <p className="mt-3 max-w-[70ch] leading-relaxed text-muted">A personal, live 90-minute workshop to build AI literacy and put AI to work on your own idea, task, or workflow. Introductory price: CA$99.</p>
        <Link href="/ai-workshop" className="mt-4 inline-block font-medium text-accent-strong underline underline-offset-4">Explore the AI Workshop →</Link>
      </div>

      {/* Optional finder. The full list below is never gated behind it. */}
      <div className="mt-12">
        <Suspense fallback={<CourseQuizFallback />}>
          <CourseQuiz />
        </Suspense>
      </div>

      <h2 id="guides" className="font-display mt-14 scroll-mt-24 text-2xl tracking-tight text-ink">
        All practical guides
      </h2>

      <div className="mt-6 space-y-4 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0">
        {COURSES.map((course, i) => {
          const available = course.status === "Available";
          const inner = (
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:h-full lg:flex-col lg:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      "font-display text-sm font-semibold",
                      TONE_TEXT[course.tone]
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl text-ink">
                    {course.title}
                  </h2>
                  {!available ? <Pill tone={course.tone}>{course.status}</Pill> : null}
                </div>
                <p className="prose-scale-sm mt-2 leading-relaxed text-ink/85">{course.blurb}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Pill tone={course.tone}>{course.level}</Pill>
                  {available ? (
                    <Pill tone={course.tone}>{course.lessons.length} lessons</Pill>
                  ) : null}
                  <Pill tone={course.tone}>Free</Pill>
                </div>
              </div>
              {available ? (
                <span
                  className={cn(
                    "shrink-0 text-sm font-medium",
                    TONE_TEXT[course.tone]
                  )}
                >
                  Start course →
                </span>
              ) : null}
            </div>
          );

          const barClass = cn(
            "relative overflow-hidden rounded-3xl border border-line bg-surface p-7",
            "before:absolute before:inset-y-0 before:left-0 before:w-1.5 before:content-['']",
            LEFT_BAR[course.tone]
          );

          return (
            <Reveal key={course.slug} delay={i * 0.05} className="lg:h-full">
              {available ? (
                <HoverLift className="lg:h-full">
                  <Link
                    href={`/courses/${course.slug}`}
                    className={cn(barClass, "block transition-colors hover:border-transparent lg:h-full")}
                  >
                    {inner}
                  </Link>
                </HoverLift>
              ) : (
                <div className={cn(barClass, "opacity-70")}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </div>
    </Container>
  );
}
