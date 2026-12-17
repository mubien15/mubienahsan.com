export type NavLink = {
  href: string;
  label: string;
  summary: string;
  /** Extra path prefixes this item should light up for, e.g. /research owns /agents. */
  owns?: string[];
};

export const NAV_LINKS: NavLink[] = [
  { href: "/lab", label: "Future Lab", summary: "Experiments, tools and projects", owns: ["/projects", "/launch-review"] },
  { href: "/frozentruth", label: "Insights", summary: "Frozen Truth, research and reading", owns: ["/briefing", "/research", "/agents", "/library"] },
  { href: "/courses", label: "Learn", summary: "Free AI courses and individual workshops", owns: ["/ai-workshop", "/careers"] },
  { href: "/about", label: "About", summary: "My story and contact details" },
];

export const SECONDARY_LINKS = [
  { href: "/research", label: "Research" },
  { href: "/library", label: "Library" },
  { href: "/projects", label: "Projects" },
  { href: "/ai-workshop", label: "AI Workshop" },
];

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/mubienahsan",
  instagram: "https://www.instagram.com/_mubien_",
  fable: "https://scenariolab.quest",
};
