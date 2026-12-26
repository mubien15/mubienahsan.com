import type { Tone } from "@/components/ui";

export type TopicSlug = "understanding-ai" | "building-with-ai" | "trusting-ai" | "working-with-ai";
export type Topic = { slug: TopicSlug; title: string; question: string; description: string; tone: Tone };
export type Resource = { title: string; href: string; kind: string; description: string; topics: TopicSlug[] };
export type Edition = { id: string; title: string; summary: string; subtitle?: string; meta: string; image: string; alt: string; width: number; height: number; href: string; topics: TopicSlug[]; companion: { title: string; href: string; description: string }; /** The complete text is public at `href`. Every other letter stays email only. */ open?: boolean };

export const TOPICS: Topic[] = [
  {
    "slug": "understanding-ai",
    "title": "Understanding AI",
    "question": "I want to understand what is changing",
    "description": "Research-backed perspectives on AI capabilities, economics and the implications for our work and society.",
    "tone": "accent"
  },
  {
    "slug": "building-with-ai",
    "title": "Building with AI",
    "question": "I want to build something useful",
    "description": "Lessons from real AI builds, including design decisions, mistakes and practical frameworks you can apply.",
    "tone": "mint"
  },
  {
    "slug": "trusting-ai",
    "title": "Trusting AI",
    "question": "I want to know when to trust AI",
    "description": "Practical approaches to evaluation, verification, governance and responsible AI decisions.",
    "tone": "grape"
  },
  {
    "slug": "working-with-ai",
    "title": "Working with AI",
    "question": "I want to stay relevant at work",
    "description": "Adapt your skills, career and way of working as AI changes what is possible.",
    "tone": "gold"
  }
];

// Newest first. These are public previews; complete letters are delivered by email.
// Letter 004 is the one open letter, so readers can try a full letter before subscribing.
export const EDITIONS: Edition[] = [
  {
    "id": "issue-006",
    "title": "If this were a bank, I’d call it a red report",
    "subtitle": "What I see when I read a report about AI agents the way I would read an audit.",
    "summary": "In my professional life, I’ve written plenty of audit reports for large banks, so when an outside research group published its findings on how Anthropic monitors its own AI agents, I read them from an audit perspective. My personal judgment is that this one would be a red report, which in a bank would mean immediate attention from management and a follow-up to make sure the root cause has been fixed. In this letter, I explain how I came to that rating and what I would add to be fair to the company, and I ask who keeps track when there are roughly eight AI agents running for every employee. I also turn the question around to the AI systems the rest of us rely on, which are often considered safe because a person looks at the result.",
    "meta": "Letter 006 · January 2027 · AI / Governance / Work",
    "image": "/images/frozen-truth/issue-006.svg",
    "alt": "A lone figure with a lantern stands at a low wall of ice while countless small blue lights stream past it, a few of them glowing red.",
    "width": 1200,
    "height": 675,
    "href": "/frozentruth#issue-006",
    "topics": [
      "trusting-ai",
      "understanding-ai",
      "working-with-ai"
    ],
    "companion": {
      "title": "The Oversight Threshold",
      "href": "/research/autonomy-governance",
      "description": "My framework for testing whether human review of AI works."
    }
  },
  {
    "id": "issue-005",
    "title": "The best AI skill might tell you not to build",
    "subtitle": "Four free skills for deciding what to build, designing it, and finding out whether it works.",
    "summary": "Letter 004 ended with five questions to ask before you build an AI agent. They are easy to agree with, and just as easy to skip once you have an idea you like. So I published four free AI skills that ask them for you. In this letter, I follow one fictional idea that seems to save 16 hours a month until you look at where the numbers come from. I also explain why a simple script can be a better answer than five agents, and share a habit for judging AI answers that you can use without any skill.",
    "meta": "Letter 005 · January 2027 · AI / Building / Work",
    "image": "/images/frozen-truth/issue-005.svg",
    "alt": "A lone figure at the end of a path of four amber stones, facing a building that exists only as a dashed outline.",
    "width": 1200,
    "height": 675,
    "href": "/frozentruth#issue-005",
    "topics": [
      "building-with-ai",
      "trusting-ai",
      "working-with-ai"
    ],
    "companion": {
      "title": "Four AI skills on GitHub",
      "href": "https://github.com/mubien15/ai-skills",
      "description": "Free to use and adapt, with written guidance, templates and worked examples."
    }
  },
  {
    "id": "issue-004",
    "title": "Building an AI agent is the easy part.",
    "subtitle": "Five lessons from turning messy problems into useful, verifiable AI workflows.",
    "summary": "When I built Fable, I learned that shipping a product is easier than finding a problem worth solving. Building an AI governance agent taught me a different lesson: a technically impressive workflow is not necessarily reliable. In this letter, I share the process I use to decide what is worth building, break a complex workflow into reusable skills, separate fixed rules from AI reasoning, and make the results something a human can actually verify. Includes a six-part Skill Canvas and a walkthrough of a real assessment run.",
    "meta": "Letter 004 · December 2026 · AI / Building / Work",
    "image": "/images/frozen-truth/issue-004.webp",
    "alt": "A warm amber network of structured paths beneath layers of blue ice, with a lone observer.",
    "width": 1672,
    "height": 941,
    "href": "/frozentruth/building-an-ai-agent-is-the-easy-part",
    "open": true,
    "topics": [
      "building-with-ai",
      "trusting-ai",
      "working-with-ai"
    ],
    "companion": {
      "title": "AI Skill Canvas",
      "href": "/playbooks/ai-skill-canvas",
      "description": "A six-part specification to turn a repeatable task into a reusable AI skill."
    }
  },
  {
    "id": "issue-003",
    "title": "2027: A world struggling to keep up",
    "summary": "The final months of 2026 offered a glimpse of a more connected, more vulnerable world. In this letter, I explore why businesses may deliberately disconnect to protect critical operations, why AI infrastructure could become a major target, how voice-first technology could change our relationship with screens, and how accelerating AI development may shift us from convenience to dependence. These are personal views grounded in developments already underway, not certainties about the future.",
    "subtitle": "My view on the year ahead: what happens when technology accelerates faster than our ability to adapt?",
    "meta": "Letter 003 · December 2026 · AI / Cybersecurity / Society",
    "image": "/images/frozen-truth/issue-003.png",
    "alt": "A towering wave of ice rises above distant data-center lights on a frozen horizon.",
    "width": 1672,
    "height": 1005,
    "href": "/frozentruth#issue-003",
    "topics": [
      "understanding-ai",
      "trusting-ai",
      "working-with-ai"
    ],
    "companion": {
      "title": "Your profession in 2030",
      "href": "/lab#career-scenario",
      "description": "Explore your own future-of-work scenario."
    }
  },
  {
    "id": "issue-002",
    "title": "The Singularity Won’t Announce Itself",
    "summary": "The technological singularity is often imagined as a dramatic turning point. But what if it arrives gradually, through breakthroughs that become ordinary before we understand their consequences? Taking Sam Altman’s remarks about living through the singularity as a starting point, this letter explores how AI-assisted research could accelerate the development of AI itself, why human institutions operate on a different clock, and how the gap between technological capability and meaningful oversight could become a systemic risk. It distinguishes what is already happening from what remains hypothetical.",
    "subtitle": "What happens when technological progress moves faster than humanity’s ability to comprehend it?",
    "meta": "Letter 002 · December 2026 · AI / Society / Governance",
    "image": "/images/frozen-truth/issue-002.svg",
    "alt": "A lone figure approaches a dark monolith with a narrow glowing edge in a vast frozen landscape.",
    "width": 1200,
    "height": 675,
    "href": "/frozentruth#issue-002",
    "topics": [
      "understanding-ai",
      "trusting-ai"
    ],
    "companion": {
      "title": "When AI learns: what actually changes?",
      "href": "/research/learning-and-self-improvement",
      "description": "Go deeper into learning and self-improvement."
    }
  },
  {
    "id": "issue-001",
    "title": "When intelligence becomes cheaper, what becomes valuable?",
    "summary": "As AI lowers the cost of producing answers, the economics of knowledge work could change fundamentally. This letter examines where economic value may move, why cheaper output is not necessarily more productive work, and what the growing importance of judgment, verification and trust could mean for careers and organizations.",
    "meta": "Letter 001 · December 2026 · AI / Economics / Work",
    "image": "/images/frozen-truth/issue-001.svg",
    "alt": "A single amber crystal stands out among countless blue crystalline shapes on a frozen landscape.",
    "width": 1200,
    "height": 675,
    "href": "/frozentruth/when-intelligence-becomes-cheaper",
    "topics": [
      "understanding-ai",
      "working-with-ai",
      "trusting-ai"
    ],
    "companion": {
      "title": "The Verification Gap",
      "href": "/essays/the-verification-gap.pdf",
      "description": "Explore why verification matters when generating answers becomes cheap."
    }
  }
];

export const RESOURCES: Resource[] = [
  {
    "title": "AI Skill Canvas",
    "href": "/playbooks/ai-skill-canvas",
    "kind": "Template",
    "description": "A downloadable six-part specification and worked example for building reusable AI skills.",
    "topics": [
      "building-with-ai",
      "working-with-ai",
      "trusting-ai"
    ]
  },
  {
    "title": "Inside an AI governance assessment",
    "href": "/projects/ai-governance-agent#demonstration",
    "kind": "Build case study",
    "description": "A recorded 53-control assessment: the inputs, progress, reported results and questions the agent asked.",
    "topics": [
      "building-with-ai",
      "trusting-ai"
    ]
  },
  {
    "title": "Start with one workflow, not an AI strategy",
    "href": "/playbooks#one-workflow",
    "kind": "Playbook",
    "description": "Map a repeatable task and define a small, useful prototype.",
    "topics": [
      "building-with-ai",
      "working-with-ai"
    ]
  },
  {
    "title": "Getting started with Claude Code",
    "href": "/courses/getting-started-with-claude-code",
    "kind": "Free course",
    "description": "Learn the basics of an AI coding assistant from setup to your first change.",
    "topics": [
      "building-with-ai"
    ]
  },
  {
    "title": "Ship your first app",
    "href": "/courses/ship-your-first-app",
    "kind": "Free course",
    "description": "Build and publish a small application.",
    "topics": [
      "building-with-ai"
    ]
  },
  {
    "title": "Fable",
    "href": "/projects/fable",
    "kind": "Build",
    "description": "A case study of an interactive scenario and reflection tool.",
    "topics": [
      "building-with-ai",
      "working-with-ai"
    ]
  },
  {
    "title": "A small evaluation before a big rollout",
    "href": "/playbooks#evaluate-first",
    "kind": "Playbook",
    "description": "A practical way to test an AI workflow before trusting it.",
    "topics": [
      "trusting-ai",
      "building-with-ai"
    ]
  },
  {
    "title": "Agents that Spend",
    "href": "/agents",
    "kind": "Interactive research",
    "description": "Explore agent permissions, controls and accountability.",
    "topics": [
      "trusting-ai",
      "understanding-ai"
    ]
  },
  {
    "title": "The Oversight Threshold",
    "href": "/research/autonomy-governance",
    "kind": "Research",
    "description": "When autonomy outpaces effective human oversight.",
    "topics": [
      "trusting-ai",
      "understanding-ai"
    ]
  },
  {
    "title": "AI Product Launch Review",
    "href": "/launch-review",
    "kind": "Interactive tool",
    "description": "Examine your assumptions and review readiness before launch.",
    "topics": [
      "building-with-ai",
      "trusting-ai"
    ]
  },
  {
    "title": "The Verification Gap",
    "href": "/essays/the-verification-gap.pdf",
    "kind": "Essay",
    "description": "Consider the growing importance of checking AI-generated output.",
    "topics": [
      "trusting-ai",
      "working-with-ai",
      "understanding-ai"
    ]
  },
  {
    "title": "Redesign one part of your working day",
    "href": "/playbooks#redesign-work",
    "kind": "Playbook",
    "description": "Identify what to delegate to AI, what to verify and what to keep human.",
    "topics": [
      "working-with-ai"
    ]
  },
  {
    "title": "Your profession in 2030",
    "href": "/lab#career-scenario",
    "kind": "Interactive experiment",
    "description": "Explore occupational exposure and your own AI adoption scenario.",
    "topics": [
      "working-with-ai",
      "understanding-ai"
    ]
  },
  {
    "title": "Prompting basics",
    "href": "/courses/prompting-basics",
    "kind": "Free course",
    "description": "Learn how to give an AI system clearer instructions.",
    "topics": [
      "working-with-ai",
      "building-with-ai"
    ]
  },
  {
    "title": "When AI learns: what actually changes?",
    "href": "/research/learning-and-self-improvement",
    "kind": "Research",
    "description": "Untangle what learning and self-improvement actually mean for AI systems.",
    "topics": [
      "understanding-ai"
    ]
  },
  {
    "title": "The reading library",
    "href": "/library",
    "kind": "Curated resources",
    "description": "Selected books, essays and courses on AI and technology.",
    "topics": [
      "understanding-ai"
    ]
  }
];

export function topicHref(slug: TopicSlug) { return "/topics/" + slug; }
