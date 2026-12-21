import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro, Pill, CtaLink } from "@/components/ui";
import { ReaderQuestion } from "@/components/editorial";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/playbooks", {
  title: "AI Playbooks",
  description: "Practical, independent guides for building useful AI workflows, evaluating them and redesigning your work.",
});

const playbooks = [
  {
    id: "one-workflow",
    title: "Start with one workflow, not an AI strategy",
    intro: "The first useful AI project does not need to be an autonomous agent. Choose a small problem whose success you can recognize. The goal is to learn whether the workflow gets better, not whether the demo looks impressive.",
    example: "Example: turning public industry updates into a structured reading brief. Use public source material, not client documents or confidential data.",
    steps: [
      ["Pick a repeatable task", "Write down the trigger, the inputs, the steps you take today and the output someone actually needs."],
      ["Define the output before the prompt", "For a brief, require a source link, date, two-sentence summary, and why it matters. Specify what the assistant must not invent."],
      ["Build the smallest version", "Use a chat or approved workspace first. Add retrieval, tools or automation only when the manual version is useful."],
      ["Test and compare", "Run several different examples, including messy and incomplete inputs. Compare quality and time spent reviewing against your current process."],
      ["Decide whether to scale", "If the output is consistently useful, document the workflow and its review step. If not, narrow the task or stop."]
    ],
    template: "Task: [repeatable task]\nInput: [approved source material]\nOutput: [required structure]\nConstraints: [what not to use or invent]\nCheck: flag uncertainty and missing information; cite supporting sources\nHuman review: [who decides whether the output is usable]",
    takeaway: "Make the workflow useful by hand before automating it.",
    links: [{ title: "Get the morning brief guide", href: "/#first-build" }, { title: "Learn how to build your first app", href: "/courses/ship-your-first-app" }],
  },
  {
    id: "evaluate-first",
    title: "A small evaluation before a big rollout",
    intro: "A convincing demonstration is one successful example. It tells you little about where the system fails. A small, deliberately varied evaluation gives you a better starting point for deciding whether a workflow deserves more trust.",
    example: "Example: an assistant drafts a risk summary from a fictional policy. It must distinguish what the policy says from reasonable interpretations and flag gaps rather than confidently fill them.",
    steps: [
      ["Define the decision", "Is the AI drafting, recommending or acting? A reversible draft demands different safeguards from an irreversible action."],
      ["Create a small test set", "Include ordinary, ambiguous, incomplete, contradictory and out-of-scope examples. Use synthetic or approved data."],
      ["Write the rubric first", "Check factual accuracy, evidence, completeness, uncertainty and appropriate refusal. Define critical failures that block release."],
      ["Evaluate consistently", "Record the input, model and instructions, output, score, reviewer notes and failure category. Include independent review where the stakes justify it."],
      ["Fix, retest, then monitor", "Change a specific weakness and rerun the relevant tests. Keep permissions narrow and review after changes to the model, tools or data."]
    ],
    template: "Test case: [input and scenario]\nExpected behavior: [what must happen]\nCritical failure: [what must never happen]\nResult: [pass / needs review / fail]\nEvidence: [source or observation]\nFollow-up: [fix, owner and retest]",
    takeaway: "A small evaluation is a starting point, not proof that a system is safe. Match the depth of testing and oversight to the consequences of failure.",
    links: [{ title: "Explore the AI Product Launch Review", href: "/launch-review" }, { title: "Read The Oversight Threshold", href: "/research/autonomy-governance" }],
  },
  {
    id: "redesign-work",
    title: "Redesign one part of your working day",
    intro: "Rather than asking whether AI will replace a job, ask which parts of the job can change. Some tasks benefit from faster drafts; others need judgment, context, relationships and accountability.",
    example: "Example: preparing for a meeting. Let AI organize approved notes and draft questions, verify the resulting facts yourself, and keep the conversation and decisions human-led.",
    steps: [
      ["List the tasks", "Pick a normal working day and list the activities that take meaningful time."],
      ["Sort by consequence", "Separate low-risk drafting and organization from recommendations, sensitive information and decision-making."],
      ["Choose one experiment", "Select a low-risk task and define the human-owned final output. Use only tools and information you are authorized to use."],
      ["Measure review as well as generation", "Compare end-to-end time and usefulness, including corrections. More generated words are not necessarily better work."],
      ["Keep the valuable part human", "Decide what to keep: source verification, accountability, professional judgment and conversations with people. Revise the workflow as you learn."]
    ],
    template: "Current task: [what I do today]\nAI can help with: [drafting or organization]\nI must verify: [facts, assumptions, sources]\nI keep ownership of: [decisions and accountability]\nSuccess: [quality and total time, including review]",
    takeaway: "Aim for better decisions and more time for important work, not simply more output.",
    links: [{ title: "Explore Your profession in 2030", href: "/lab#career-scenario" }, { title: "Learn prompting basics", href: "/courses/prompting-basics" }],
  }
];

export default function Playbooks() {
  return <Container className="py-10 sm:py-16">
    <Link href="/frozentruth#topics" className="text-sm font-semibold text-accent">← Frozen Truth</Link>
    <div className="mt-6"><PageIntro eyebrow="Practical AI" title="AI playbooks.">Small, repeatable approaches to using AI at work. These are independent public guides with examples you can adapt, not claims of measured results or employer procedures.</PageIntro></div>
    <section className="mt-8 rounded-3xl border border-orange bg-surface p-6 sm:p-9">
      <Pill tone="accent">Free template</Pill>
      <h2 className="font-display mt-4 text-3xl text-ink">AI Skill Canvas</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">Define the purpose, inputs, instructions, decision logic, boundaries and output of one reusable skill before connecting it to a larger workflow. Includes a worked example.</p>
      <CtaLink href="/playbooks/ai-skill-canvas" className="mt-5">Open the canvas and downloads →</CtaLink>
    </section>
    <nav aria-label="Playbook contents" className="mt-6 grid gap-3 sm:grid-cols-3">{playbooks.map(book => <Link key={book.id} href={"#" + book.id} className="rounded-2xl border border-line bg-surface p-5 font-medium text-ink hover:border-orange">{book.title} →</Link>)}</nav>
    <div className="mt-10 space-y-8">{playbooks.map(book => <article key={book.id} id={book.id} className="scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-10">
      <div className="max-w-3xl"><Pill tone="accent">Practical playbook</Pill><h2 className="font-display mt-4 text-3xl leading-tight text-ink sm:text-4xl">{book.title}</h2><p className="mt-4 leading-relaxed text-muted">{book.intro}</p><p className="mt-5 rounded-xl bg-accent-soft p-4 leading-relaxed text-ink">{book.example}</p>
      <h3 className="font-display mt-8 text-2xl text-ink">How to approach it</h3>
      <ol className="mt-4 space-y-5">{book.steps.map(([title, description], i) => <li key={title} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">{i + 1}</span><div><h4 className="font-semibold text-ink">{title}</h4><p className="mt-1 leading-relaxed text-muted">{description}</p></div></li>)}</ol>
      <h3 className="font-display mt-8 text-xl text-ink">A template to adapt</h3><pre className="mt-3 whitespace-pre-wrap break-words rounded-2xl border border-line bg-accent-soft p-5 text-sm leading-relaxed text-ink">{book.template}</pre>
      <p className="mt-5 font-medium leading-relaxed text-ink">{book.takeaway}</p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-5">{book.links.map(link => <Link key={link.href} href={link.href} className="text-sm font-semibold text-accent hover:underline">{link.title} →</Link>)}</div></div>
    </article>)}</div>
    <div className="mt-10 rounded-3xl bg-accent-soft p-7 sm:p-9"><h2 className="font-display text-2xl text-ink">Go deeper with Frozen Truth.</h2><p className="mt-2 text-muted">Go behind the builds, explore research-backed insights and discover practical ways to work better with AI. Complete editions are free, exclusively by email.</p><CtaLink href="/frozentruth#subscribe" className="mt-5">Subscribe free →</CtaLink></div>
    <div className="mt-12"><ReaderQuestion /></div>
  </Container>;
}
