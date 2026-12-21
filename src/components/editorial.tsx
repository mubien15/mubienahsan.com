import Link from "next/link";
import Image from "next/image";
import { Eyebrow, Pill } from "@/components/ui";
import { TOPICS, topicHref, type Edition, type TopicSlug, type Resource } from "@/content/editorial";
import { Reveal } from "@/components/motion";
import { ReaderQuestionForm } from "@/components/reader-question-form";

export function TopicGrid() {
  return <div className="grid gap-4 sm:grid-cols-2">
    {TOPICS.map(topic => <Link key={topic.slug} href={topicHref(topic.slug)} className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-orange sm:p-7">
      <Eyebrow tone={topic.tone}>{topic.title}</Eyebrow>
      <h3 className="font-display mt-3 text-2xl leading-tight text-ink">{topic.question}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{topic.description}</p>
      <span className="mt-5 text-sm font-semibold text-accent">Explore topic →</span>
    </Link>)}
  </div>;
}

export function TopicNav({ current }: { current?: TopicSlug }) {
  return <nav aria-label="Browse topics" className="flex flex-wrap gap-2">
    {TOPICS.map(topic => <Link key={topic.slug} href={topicHref(topic.slug)} aria-current={current === topic.slug ? "page" : undefined} className={current === topic.slug ? "rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white" : "rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-orange"}>{topic.title}</Link>)}
  </nav>;
}

export function EditionArtwork({ edition }: { edition: Edition }) {
  return <div className="relative aspect-video overflow-hidden rounded-2xl" style={edition.id === "issue-003" ? { containerType: "inline-size" } : undefined}>
    <Image src={edition.image} alt={edition.alt} width={edition.width} height={edition.height} unoptimized className="h-full w-full object-cover" />
    {edition.id === "issue-003" ? <><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#081a35]/65 via-[#081a35]/15 to-transparent" /><span aria-hidden="true" className="absolute bottom-[8%] left-[7%] whitespace-nowrap font-display text-xl font-semibold leading-none tracking-tight text-white drop-shadow-lg" style={{ fontSize: "clamp(1rem, 24cqw, 3.75rem)" }}>2027<span className="text-orange">.</span></span></> : null}
  </div>;
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return <div className="grid gap-4 sm:grid-cols-2">
    {resources.map(resource => <Link key={resource.href} href={resource.href} className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-orange">
      <Pill>{resource.kind}</Pill><h3 className="font-display mt-3 text-xl leading-tight text-ink">{resource.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{resource.description}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-accent">Explore →</span>
    </Link>)}
  </div>;
}

export function ReaderQuestion() {
  return <Reveal><section id="reader-questions" className="scroll-mt-24 rounded-3xl border border-line bg-surface p-7 sm:p-10">
    <Eyebrow tone="accent">From you to me</Eyebrow>
    <h2 className="font-display mt-3 text-3xl text-ink">What are you trying to solve with AI?</h2>
    <p className="mt-3 max-w-2xl leading-relaxed text-muted">Tell me about a problem you&apos;re facing, a workflow you&apos;re trying to improve, or something about AI you&apos;d like to understand. Your question could inspire a future edition of Frozen Truth. Your note comes directly to me.</p>
    <ReaderQuestionForm />
    <div className="mt-6 border-t border-line pt-5"><h3 className="font-display text-xl text-ink">Building something interesting?</h3><p className="mt-2 text-sm leading-relaxed text-muted">I&apos;d also love to hear about your own AI experiments and the lessons you&apos;ve learned. Share your experience using the same form above.</p></div>
  </section></Reveal>;
}
