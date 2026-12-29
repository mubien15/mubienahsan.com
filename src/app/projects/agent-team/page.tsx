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
            <p>I wanted AI to help me with more than I could get through chat windows. My website is also a side business, and I wanted to expand it and use AI properly while doing so. I am interested in the architecture of AI and AI agents, so I set out to architect a whole team of them across the main sections of my website and business.</p>
            <p>Each agent is an AI model with a written role, a method to follow and a short list of tools. The team came together over the holiday season in December 2026, and it has eleven agents in six small teams.</p>
            <p>I started with the Voice editor because, even though it&apos;s AI, I want the publication to sound like me. At the end of the day, I will edit each publication before it goes live, but to have fewer edits to do, I teach the AI to sound like me.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">How the work moves</h2>
            <p>Picture a small office with the Chief of Staff at the front desk. This pattern is known as hub and spoke: one coordinator hands out the work, and the specialists, called subagents, never start each other. They all follow one CLAUDE.md, a shared policy file that says who decides, what each team may do and who hands what to whom. Each agent also has its own skill, a file called SKILL.md that holds its method and output format, so the method can change without touching the role.</p>
            <AgentTeamDiagram />
            <p>For my newsletter, <Link href="/frozentruth" className="font-semibold text-accent hover:underline">Frozen Truth</Link>, the work follows a fixed sequential pipeline, where each step starts from the result of the last one. The Researcher suggests three stories, and I pick one and say what I think. The Letter writer drafts the letter from my view, and the Voice editor checks the draft against my notes. Once I approve a letter, the Post writer cuts it down into drafts for social media, and I do the posting myself.</p>
            <p>I put myself at the points where a mistake is expensive or hard to take back. The story decides what a letter stands for, my approval is the last chance to catch something wrong, and a post is public once it is out. Everything before that can be done again cheaply, but the work waits for me.</p>
            <p>Each agent starts in its own isolated context, without the conversation around the task, although it can still see the project&apos;s saved notes. This keeps the Voice editor&apos;s review independent, because it did not write the draft it judges. The trade-off is that the agents can miss what the Chief of Staff forgets to pass on.</p>
            <p>Each agent also has scoped tool access, meaning only the tools its role needs. Two of them read data from the newsletter service through MCP, a standard way to connect AI to other software. None of the eleven has a tool for editing, sending or publishing, so the system itself enforces that limit, but when the Site monitor finds a problem on the website, it can only suggest a fix. Hooks, which are commands that run automatically at set moments, are not used, because they do not run in the place where these agents work, so the missing tool does that job. Staying on topic is prompt-based guidance, an instruction the agents are asked to follow.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">When the check was wrong</h2>
            <p>On a real draft, the final check was wrong twice, because the Chief of Staff had not read all of a long report. It called one line unsupported and one figure wrong, although the report backed both, so the check now has to read long reports to the end.</p>
            <h2 className="font-display pt-6 text-2xl leading-tight text-ink sm:text-3xl">What I learned so far</h2>
            <p>It&apos;s very important to get the orchestration and the architecture right, including how the skills of each agent are separated and how the agents work together. Everything needs to be in a proper sequence.</p>
            <p>Building is easy, evaluation is separate. For its evaluation, the Letter writer got six made-up requests with planted traps, where the right behaviour was written down beforehand. It handled all six, but its first drafts put small reactions in my mouth that I had never mentioned, so every sentence with &quot;I&quot; is now checked against my notes. Three newer cases brought out two more mistakes.</p>
            <p>If you try something similar, read the results yourself even when every evaluation has passed, and open the original source when a check reports a mistake, because the check can be wrong too.</p>
          </div>
        </article>
      </div>
    </Container>
  );
}
