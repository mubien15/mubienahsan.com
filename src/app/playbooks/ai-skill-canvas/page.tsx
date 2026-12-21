import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro, Pill, CtaLink } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/playbooks/ai-skill-canvas", {
  title: "AI Skill Canvas — Free template",
  description: "A practical six-part template to design a reusable AI skill. Download the PDF or Markdown and see a worked governance assessment example.",
});

const sections = [
  ["Purpose", "What does the skill accomplish? Who uses the result? What is in or out of scope?", "Assess one section of a chosen AI governance framework against the supplied documentation; do not deliver a final compliance opinion."],
  ["Inputs", "What information, rules, context and parameters are required? What must be checked before execution?", "Framework section and its criteria, AI system documentation, assessment methodology and allowed source references. Check that the section and documentation are present."],
  ["Instructions", "Describe the actions in sequence. Include the check that each step needs.", "1. Read the selected criteria. 2. Locate relevant evidence in the documentation. 3. Compare evidence against each criterion. 4. Draft the result and identify gaps. 5. Prepare questions for missing information."],
  ["Decision logic", "What is fixed? Where does AI interpretation add value? What happens if the evidence conflicts or is incomplete?", "Use the defined assessment statuses and rules. Interpret whether cited evidence addresses the criterion. Flag insufficient evidence instead of inventing a conclusion. Identify contradictions for review."],
  ["Tools & boundaries", "Which tools, sources and actions are permitted? What is prohibited or must be escalated?", "Use only the supplied documentation and authorized framework. Do not invent evidence, change the framework, issue a compliance certification or take external actions."],
  ["Output", "What structure, evidence, caveats and completion criteria are required?", "One record per control: reference, proposed status, evidence or gap, rationale, question and proposed remediation where relevant. Complete when each control in the section has a record or an explicit reason why it could not be assessed."],
];

export default function SkillCanvas() {
  return <Container className="py-10 sm:py-16">
    <Link href="/playbooks" className="text-sm font-semibold text-accent">← AI playbooks</Link>
    <div className="mt-6"><PageIntro eyebrow="Practical AI · Free template" title="AI Skill Canvas.">A lightweight specification for one reusable capability. Before making an agent more complex, make its individual skills clear enough to build, use and challenge.</PageIntro></div>
    <div className="mt-6 flex flex-wrap gap-3">
      <a href="/resources/ai-skill-canvas.pdf" download="AI Skill Canvas.pdf" className="rounded-full bg-orange px-5 py-3 text-sm font-semibold text-white">Download PDF ↓</a>
      <a href="/resources/ai-skill-canvas.md" download="AI Skill Canvas.md" className="rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink hover:border-accent">Download Markdown ↓</a>
    </div>
    <div className="mt-9 rounded-3xl border border-line bg-surface p-6 sm:p-9">
      <h2 className="font-display text-3xl text-ink">The six building blocks</h2><p className="mt-3 max-w-3xl leading-relaxed text-muted">Describe one task at a useful level of scope. Too narrow, and it becomes difficult to reuse. Too broad, and the output becomes inconsistent. The canvas helps make that boundary explicit.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{sections.map(([name,question],i) => <section key={name} className="rounded-2xl border border-line p-5"><p className="text-xs font-semibold uppercase tracking-wider text-accent">{String(i+1).padStart(2,"0")}</p><h3 className="font-display mt-2 text-xl text-ink">{name}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{question}</p></section>)}</div>
    </div>
    <section className="mt-10">
      <Pill tone="mint">Worked example</Pill>
      <h2 className="font-display mt-3 text-3xl text-ink">Assess one governance framework section</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">This is an illustrative skill specification inspired by my AI governance prototype, not a copy of its internal prompt or a claim that every proposed behavior has been validated.</p>
      <dl className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface divide-y divide-line">{sections.map(([name,,example]) => <div key={name} className="grid gap-2 p-5 sm:grid-cols-[11rem_1fr] sm:p-6"><dt className="font-semibold text-ink">{name}</dt><dd className="leading-relaxed text-muted">{example}</dd></div>)}</dl>
      <CtaLink href="/projects/ai-governance-agent#demonstration" className="mt-5" variant="secondary">See the recorded assessment →</CtaLink>
    </section>
    <section className="mt-10 rounded-3xl border border-line bg-accent-soft p-6 sm:p-9">
      <h2 className="font-display text-2xl text-ink">After the skill is specified</h2>
      <p className="mt-3 leading-relaxed text-muted">Integration, evaluation and lifecycle management matter, but they are separate from the initial skill design. Connect skills in the right order; validate against known and unseen cases, including missing documents; and define human review based on the impact of an incorrect output.</p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3"><Link href="/playbooks#evaluate-first" className="font-semibold text-accent hover:underline">A small evaluation before a big rollout →</Link><Link href="/frozentruth#issue-004" className="font-semibold text-accent hover:underline">The Frozen Truth Issue 004 preview →</Link></div>
    </section>
  </Container>;
}
