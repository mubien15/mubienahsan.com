export type NavLink = {
  href: string;
  label: string;
  summary: string;
  /** Extra path prefixes this item should light up for, e.g. /research owns /agents. */
  owns?: string[];
};

export const NAV_LINKS: NavLink[] = [
  { href: "/frozentruth", label: "Frozen Truth", summary: "Independent newsletter", owns: ["/briefing", "/topics", "/playbooks"] },
  { href: "/research", label: "Research", summary: "In-depth investigations and frameworks", owns: ["/agents", "/library"] },
  { href: "/projects", label: "Builds", summary: "AI products, tools and experiments", owns: ["/lab", "/launch-review"] },
  { href: "/courses", label: "Learn", summary: "Free AI courses and individual workshops", owns: ["/ai-workshop", "/careers"] },
  { href: "/about", label: "About", summary: "My story and contact details" },
];

export const SECONDARY_LINKS = [
  { href: "/lab", label: "Future Lab" },
  { href: "/library", label: "Library" },
  { href: "/ai-workshop", label: "AI Workshop" },
];

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/mubienahsan",
  github: "https://github.com/mubien15",
  instagram: "https://www.instagram.com/_mubien_",
  fable: "https://scenariolab.quest",
};
