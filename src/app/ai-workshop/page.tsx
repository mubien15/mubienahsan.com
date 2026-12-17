import Link from "next/link";
import { Container } from "@/components/container";
import { CtaLink } from "@/components/ui";
import { CareerEnquiryForm } from "@/components/career-enquiry-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/ai-workshop", {
  title: "AI Workshop",
  description: "A live, individual 90-minute AI workshop with Mubien. Bring a real problem, understand the technology, and build a practical solution together. Introductory price: CA$99.",
});

const OUTCOMES = [
  { title: "Make sense of AI", body: "Understand what models, prompts, agents, and tools actually do, what the headlines mean, and where the limitations are." },
  { title: "Find the right use case", body: "Bring a task or idea from work, study, or everyday life. Together we decide where AI can genuinely help and choose an appropriate tool." },
  { title: "Build something useful", body: "Work through a real problem with AI, test the result, improve it, and learn how to repeat the approach independently." },
];

const STEPS = [
  { title: "Before the workshop", body: "Tell me about your experience with AI and a problem you want to tackle. We agree on a realistic goal for our time together." },
  { title: "Understand · 20 minutes", body: "We unpack the relevant AI concepts, tools, and limitations in plain language so you know what you are working with." },
  { title: "Build · 55 minutes", body: "We work through your problem hands-on, whether it is a workflow, research task, personal project, or a small prototype. You take part in the decisions, not just watch a demonstration." },
  { title: "Test and take it further · 15 minutes", body: "We check what the result can and cannot do, discuss safe use, and identify practical next steps you can take on your own." },
];

const FAQS = [
  { question: "Who is this for?", answer: "Anyone who wants to use AI more confidently: students, professionals, small business owners, and curious people who have tried AI but want to get more out of it. No particular industry background is required." },
  { question: "Do I need to know how to code?", answer: "No. We start from your current experience. If coding or another technical tool would help with your problem, we can explore it at a level that makes sense for you." },
  { question: "What kind of problem can I bring?", answer: "A repetitive task, a research problem, a workflow you want to improve, or an idea for a small app or tool. We agree on a manageable scope beforehand. Please use only information you have permission to share." },
  { question: "Will I leave with a finished product?", answer: "The goal is a useful working starting point and the understanding to improve it yourself. More complex ideas may need additional work. This is a learning workshop, not a promise to deliver a production-ready system." },
  { question: "How do booking and payment work?", answer: "Send an enquiry first. I will reply to discuss your goal and confirm fit. We agree on the session date, tools, any additional tool costs, and cancellation or rescheduling terms before payment. Submitting this form does not reserve a session or charge you." },
];

export default function AIWorkshopPage() {
  return (
    <Container className="py-12 sm:py-16 lg:py-20">
      <header className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-10 lg:p-14">
        <div aria-hidden className="glow glow-gold pointer-events-none absolute -right-48 -top-64 h-[32rem] w-[32rem] rounded-full opacity-50" />
        <div className="relative grid gap-10 lg:grid-cols-[1.35fr_0.75fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-strong">AI workshop · with Mubien</p>
            <h1 className="font-display mt-5 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Understand AI.<br />Build something useful.
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
              AI is moving quickly, and knowing what to do with it can feel overwhelming. Bring a real problem or idea to a personal, hands-on workshop. We&apos;ll make sense of the technology and put it to work together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#pilot" className="text-base">Explore the 90-minute workshop</CtaLink>
              <CtaLink href="/courses" variant="secondary" className="text-base">Explore free AI courses</CtaLink>
            </div>
          </div>
          <aside className="rounded-3xl border border-blue-200 bg-accent-soft/60 p-6 sm:p-8" aria-label="A problem we could work on">
            <p className="text-sm font-medium text-mint">A question we could work through</p>
            <p className="font-display mt-4 text-2xl leading-snug text-ink sm:text-3xl">
              I spend an hour every week sorting and summarizing information. Can AI help?
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink/80">
              Break down the task, choose a tool, build a repeatable workflow, and test whether it actually saves time.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted">One example. Your workshop starts with your own problem.</p>
          </aside>
        </div>
      </header>

      <section className="py-14 sm:py-20" aria-labelledby="outcomes-title">
        <h2 id="outcomes-title" className="font-display text-3xl tracking-tight text-ink sm:text-4xl">Learn by putting AI to work.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {OUTCOMES.map((item) => (
            <article key={item.title} className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <h3 className="font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pilot" className="scroll-mt-24 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14" aria-labelledby="pilot-title">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-strong">The 90-minute workshop</p>
          <h2 id="pilot-title" className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">Your problem. Our working session.</h2>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">Bring something you genuinely want to solve. We&apos;ll build your AI literacy as we work, so you understand both the result and how we got there.</p>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {STEPS.map((step) => (
              <article key={step.title} className="py-6">
                <h3 className="font-display text-xl text-ink">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-3xl border border-accent/25 bg-accent-soft/50 p-7 sm:p-9 lg:sticky lg:top-24" aria-label="Workshop price">
          <p className="text-sm font-semibold text-accent-strong">Individual online workshop</p>
          <p className="font-display mt-4 text-5xl tracking-tight text-ink">CA$99</p>
          <p className="mt-2 text-base text-muted">Introductory price for one 90-minute session.</p>
          <ul className="mt-6 space-y-3 text-base leading-relaxed text-ink/85">
            <li>One live, individual 90-minute session</li>
            <li>AI literacy and tool selection</li>
            <li>Hands-on work on your real problem</li>
            <li>A practical starting point and next steps</li>
          </ul>
          <CtaLink href="#enquire" className="mt-7 w-full text-base">Enquire about the workshop</CtaLink>
          <p className="mt-4 text-sm leading-relaxed text-muted">We confirm fit, availability, and booking terms before payment. No payment is taken on this page.</p>
        </aside>
      </section>

      <section className="mt-16 grid gap-8 rounded-3xl border border-line bg-surface p-7 sm:mt-20 sm:p-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-14" aria-labelledby="background-title">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">Who you will work with</p>
          <h2 id="background-title" className="font-display mt-3 text-3xl text-ink">Hi, I&apos;m Mubien.</h2>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          <p>I work at the intersection of AI, risk, and technology. Outside my professional work, I build AI-powered tools and study how these systems behave, where they help, and where human judgment matters.</p>
          <p>I want to make AI understandable and useful, without the hype. Rather than teach from a fixed script, I help you connect the concepts to something that matters to you.</p>
          <p className="text-base">This is an independent educational service, offered in a personal capacity and unaffiliated with any employer or AI tool provider.</p>
          <Link href="/about" className="inline-block text-base font-medium text-accent-strong underline underline-offset-4">More about my background</Link>
        </div>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="questions-title">
        <h2 id="questions-title" className="font-display text-3xl tracking-tight text-ink sm:text-4xl">A few questions you might have.</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {FAQS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer pr-4 text-lg font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{item.question}</summary>
              <p className="mt-4 max-w-[80ch] text-base leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14" aria-labelledby="enquiry-title">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-strong">Start a conversation</p>
          <h2 id="enquiry-title" className="font-display mt-3 text-3xl tracking-tight text-ink sm:text-4xl">What would you like to solve?</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">Tell me how you use AI today and what you would like to achieve. I&apos;ll reply by email to discuss whether the workshop is a good fit.</p>
          <p className="mt-4 text-base leading-relaxed text-muted">The self-paced AI courses remain free. The workshop is individual, live, and tailored to your problem.</p>
          <p className="mt-5 text-base leading-relaxed text-muted">Prefer email? Write to <a href="mailto:hello@mubienahsan.com?subject=AI%20workshop%20enquiry" className="break-all text-accent-strong underline underline-offset-4">hello@mubienahsan.com</a>.</p>
        </div>
        <CareerEnquiryForm />
      </section>
    </Container>
  );
}
