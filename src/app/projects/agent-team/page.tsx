import Link from "next/link";
import { AgentTeamDiagram } from "@/components/agent-team-diagram";
import { Container } from "@/components/container";
import { AGENT_TEAM_STORY } from "@/content/build-stories";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(AGENT_TEAM_STORY.href, {
  title: AGENT_TEAM_STORY.title,
  description: AGENT_TEAM_STORY.summary,
});

export default function AgentTeamStory() {
  return (
    <Container className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link href="/projects" className="text-sm font-semibold text-accent">← Builds</Link>
        <article className="mt-8">
          <header className="border-b border-line pb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">{AGENT_TEAM_STORY.meta}</p>
            <h1 className="font-display mt-4 text-4xl leading-tight tracking-tight text-ink sm:text-5xl">{AGENT_TEAM_STORY.title}</h1>
            <p className="mt-6 text-sm text-muted">By Mubien Ahsan</p>
          </header>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink">
            <p>I wanted AI to help me with more than I could get through chat windows. My website is also a side business, and I am interested in the architecture of AI and AI agents, so over the holiday season in December 2026 I built my own Chief of Staff. It orchestrates eleven specialist AI agents that help operate my website.</p>
            <p>What mattered most to me was the architecture itself: who is responsible for what, what each agent can reach, and which decisions stay with me. The sections below take these design decisions in the order you would face them when building a team of your own.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Start with the organization</h2>
            <p>I started with a simple question: if my website were operated by an organization, what would its teams, responsibilities and decision-making processes look like? That became the blueprint for my agent architecture.</p>
            <p>An agent, in this team, is an AI model with a written role, a method to follow and a short list of tools. The eleven agents are organized into six teams: Newsroom, Operations, Marketing, Build Lab, Learning and Compliance. Each agent focuses only on its own task. In Operations, for example, the Site monitor looks after the website, while Subscriber care looks after the newsletter&apos;s emails.</p>
            <p>Specialists need someone to connect them, and that is the job of the Chief of Staff. It takes a request, picks the right agent, hands over what that agent needs and brings the result back. This pattern is known as hub and spoke, because all communication runs through one coordinator in the middle. The trade-off is an extra step at every handoff. It is worth it, because everything needs to be in a proper sequence, and one coordinator can keep it that way.</p>
            <AgentTeamDiagram />
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Write the policy: CLAUDE.md</h2>
            <p>Coming from a risk and governance background, I designed the architecture much like a business, and a business needs a policy framework. Here that is CLAUDE.md, one shared file that applies to every agent. It says who decides, what each team&apos;s job is and what it is not, who hands what to whom, and which steps always need my explicit yes.</p>
            <p>It also holds the rules that everyone shares. An agent never invents an opinion for me, every factual claim carries a link to its original source, and nobody checks their own work. Because these rules live in one place, they do not have to be repeated, slightly differently, in eleven role descriptions.</p>
            <p>A shared policy cannot cover every detail of every job, so an agent&apos;s own file may add to it but never loosen it. If two rules conflict, the stricter one counts and the conflict is reported to me. That way, a gap in the design comes to my attention instead of being settled quietly by an agent.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Turn methods into procedures: skills</h2>
            <p>If CLAUDE.md is the policy, skills are the operating procedures. Each agent has its own, in a file called SKILL.md, which sets out the steps of the task and the exact format of the result. The role is kept in a separate file, so I can improve how an agent works without reopening the question of what it is responsible for.</p>
            <p>The Voice editor shows why this matters. I started with it because, even though it&apos;s AI, I want the publication to sound like me. At the end of the day, I will edit each publication before it goes live, but to have fewer edits to do, I teach the AI to sound like me. Its skill says that every flag quotes the line, names the problem and suggests one sentence at most.</p>
            <p>It does not rewrite the draft, which leaves more of the work with me. In return the words stay mine, and every suggestion comes with its reason.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Set the access boundaries: tools and MCP</h2>
            <p>A policy and a procedure are instructions, and an instruction depends on being followed. Tool permissions are stronger, because they decide what an agent is able to do in the first place. Each agent gets only the tools its role needs. The Researcher can search the web and open pages, while the Post writer can only read files, because it works from a text that I have already approved.</p>
            <p>The same applies to connections with other software. Subscriber care reaches my newsletter platform through MCP, the Model Context Protocol, which is a standard way to connect AI to other systems. Its reading tools are listed one by one, so it can investigate a problem and suggest a fix without being able to change anything.</p>
            <p>Many agent designs also use hooks, which are commands that run automatically at set moments and can, for example, block a step before it happens. They are useful when an agent holds a powerful tool that needs a control around it. My team works without them. The tool list does that job, and the benefit is simplicity: a tool that an agent does not have cannot be used by mistake, so there is no extra control to maintain.</p>
            <p>The price is that a suggested fix waits for my approval, even when it is a small one. In return, the agents can work through their tasks on their own, some of them on a weekly schedule, while every change to the website remains a deliberate decision.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Design the handoffs: context</h2>
            <p>Context is what an agent has in front of it when it starts to work. Each of my agents starts in its own isolated context, with its role, its skill, the policy and the files it is handed, but without the conversation around the task. This keeps reviews independent. The Voice editor judges a draft it did not write, and it does not see how the Letter writer arrived at it. What everyone needs, such as decisions I have already made, is kept in the project&apos;s saved notes, which the agents can read.</p>
            <p>The trade-off is that the Chief of Staff must provide sufficient context at every handoff. Work therefore moves as a file in a fixed format, and everything an agent needs comes in one message. If something is still missing, the agent says what it tried, what it found and what it could not check. The Letter writer, for instance, asks for my view when it is missing and does not draft without it. That can cost an extra round, but a question is much cheaper than a guess that reads like a fact.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Decide what stays with you</h2>
            <p>My newsletter, <Link href="/frozentruth" className="font-semibold text-accent hover:underline">Frozen Truth</Link>, shows how the parts work together. The Researcher starts on its own every Friday morning and brings three stories. I pick one and say what I think, and the Letter writer drafts from that. The Voice editor checks the draft against my notes, and the Letter writer makes one round of changes, because more rounds would polish me out of the letter. Then I edit and approve it, the Post writer turns the approved letter into drafts for social media, and I post them.</p>
            <p>I put myself at the points where a mistake is expensive or hard to take back. The story decides what a letter stands for, my approval is the last chance to catch something wrong, and a post is public once it is out. Everything before that can be done again cheaply. The work does wait for me at these points, and I deliberately accept that friction in exchange for greater control.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Plan how mistakes are caught</h2>
            <p>Building is easy, evaluation is separate. Evaluation means giving an agent made-up requests with planted mistakes, where the right behaviour is written down beforehand. The Letter writer had nine of them, including a request without my view, a careful opinion that is easy to overstate and a figure that was remembered wrongly. The Researcher is evaluated differently, on past weeks and against the original sources, because whether a story is worth writing about is my judgment.</p>
            <p>Real drafts get their own checks. For the Letter writer, a script puts every sentence with &quot;I&quot; next to my own words and every figure next to the words of the source. The Chief of Staff then opens the original sources again and reads long reports to the end, so that a correct line is not flagged by mistake. This takes longer than trusting a good-looking draft, but it protects what matters most in a letter, which is that the facts are right and the opinions are mine.</p>
            <p>Even a passed evaluation does not switch an agent on. It gives me the evidence, and the decision is still mine.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">Three questions before your first prompt</h2>
            <p>You do not need eleven agents to use this. Three questions sit behind the design, and they are worth answering before you write your own agent&apos;s first prompt:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>What is the agent responsible for?</li>
              <li>Which tools does it need, and which should it never get?</li>
              <li>Which decisions should remain with you?</li>
            </ul>
            <p>Your answers are the first draft of your architecture.</p>
          </div>
        </article>
      </div>
    </Container>
  );
}
