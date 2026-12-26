import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { PageIntro, CtaLink, Pill } from "@/components/ui";
import { TopicNav, EditionArtwork, ResourceList, ReaderQuestion } from "@/components/editorial";
import { TOPICS, EDITIONS, RESOURCES, topicHref } from "@/content/editorial";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return TOPICS.map(topic => ({ slug: topic.slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const topic = TOPICS.find(topic => topic.slug === slug);
  if (!topic) return {};
  return pageMetadata(topicHref(topic.slug), { title: topic.title, description: topic.description });
}
export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = TOPICS.find(topic => topic.slug === slug);
  if (!topic) notFound();
  const editions = EDITIONS.filter(edition => edition.topics.includes(topic.slug));
  const resources = RESOURCES.filter(resource => resource.topics.includes(topic.slug));
  return <Container className="py-10 sm:py-16">
    <Link href="/frozentruth#topics" className="text-sm font-semibold text-accent">← Frozen Truth · Browse topics</Link>
    <div className="mt-6"><PageIntro eyebrow="Explore a topic" title={topic.title} tone={topic.tone}>{topic.description}</PageIntro></div>
    <div className="mt-6"><TopicNav current={topic.slug} /></div>
    <section className="mt-12">
      <h2 className="font-display text-3xl text-ink">Start with these resources</h2>
      <p className="mb-5 mt-2 text-muted">Public guides, tools and research you can explore now.</p>
      <ResourceList resources={resources} />
    </section>
    {editions.length > 0 && <section className="mt-12">
      <h2 className="font-display text-3xl text-ink">From Frozen Truth</h2>
      <p className="mt-2 text-muted">Read an open edition or a preview. New editions are sent by email.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{editions.map(edition => <Link key={edition.id} href={edition.href} className="group rounded-2xl border border-line bg-surface p-4 hover:border-orange">
        <EditionArtwork edition={edition} /><div className="mt-4"><Pill>{edition.open ? "Full issue" : "Editorial preview"}</Pill></div><h3 className="font-display mt-3 text-2xl text-ink">{edition.title}</h3><p className="mt-3 text-sm font-semibold text-accent">{edition.open ? "Read the full issue →" : "Read the preview →"}</p>
      </Link>)}</div>
    </section>}
    <section className="mt-10 rounded-3xl bg-accent-soft p-7 sm:p-9"><h2 className="font-display text-2xl text-ink">Keep exploring with Frozen Truth.</h2><p className="mt-2 text-muted">Get better at working with AI through original insights, real build lessons and practical frameworks. Complete editions are free, by email.</p><CtaLink href="/frozentruth#subscribe" className="mt-5">Subscribe free →</CtaLink></section>
    <div className="mt-12"><ReaderQuestion /></div>
  </Container>;
}
