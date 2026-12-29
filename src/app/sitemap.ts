import type { MetadataRoute } from "next";
import { COURSES } from "@/content/courses";
import { PUBLISHED_CONTROLS } from "@/content/agents";
import { EDITIONS, TOPICS, topicHref } from "@/content/editorial";
import { PROJECTS } from "@/content/projects";

const SITE_URL = "https://mubienahsan.com";

/**
 * Built from the real content, so new courses and lessons appear here without
 * anyone remembering to update a list.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Use the date the content was actually revised. Generating a fresh timestamp
  // on every request tells crawlers that every page changed when it did not.
  const lastUpdated = new Date("2026-09-24");
  const reviewed = new Date("2026-11-23");
  const workshopPaths = new Set(["/ai-workshop", "/about", "/legal", "/courses"]);
  const workshopUpdated = new Date("2026-12-17");
  const refreshedPaths = new Set([
    "", "/launch-review/execution-kit", "/projects", "/projects/ai-launch-review", "/research", "/research/autonomy-governance",
    "/research/learning-and-self-improvement", "/agents", "/courses",
    "/courses/getting-started-with-claude-code",
    "/courses/getting-started-with-claude-code/setup",
    "/courses/getting-started-with-claude-code/what-is-claude-code",
    "/courses/getting-started-with-claude-code/your-first-change",
    "/courses/prompting-basics/why-most-advice-is-noise",
    "/courses/ship-your-first-app/put-it-on-the-internet",
  ]);


  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/lab`, lastModified: new Date("2026-12-04"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/frozentruth`, lastModified: new Date("2026-12-05"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/frozentruth/building-an-ai-agent-is-the-easy-part`, lastModified: new Date("2026-12-27"), changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE_URL}/frozentruth/when-intelligence-becomes-cheaper`, lastModified: new Date("2026-12-05"), changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE_URL}/ai-workshop`, lastModified: workshopUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: SITE_URL, lastModified: lastUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/courses`, lastModified: lastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/projects`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/projects/agent-team`, lastModified: new Date("2026-12-29"), changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE_URL}/launch-review`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/launch-review/execution-kit`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/launch-review/example`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/research`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/research/autonomy-governance`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/research/learning-and-self-improvement`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/agents`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/library`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: lastUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/legal`, lastModified: lastUpdated, changeFrequency: "yearly", priority: 0.2 },
  ];

  const coursePages: MetadataRoute.Sitemap = COURSES.filter(
    (course) => course.status === "Available"
  ).flatMap((course) => [
    {
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified: lastUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...course.lessons.map((lesson) => ({
      url: `${SITE_URL}/courses/${course.slug}/${lesson.slug}`,
      lastModified: lastUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  const controlPages: MetadataRoute.Sitemap = PUBLISHED_CONTROLS.map((control) => ({
    url: `${SITE_URL}/agents/${control.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectPages: MetadataRoute.Sitemap = PROJECTS.filter(
    (project) => project.caseStudy
  ).map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const editorialUpdated = new Date("2026-12-20");
  const editorialPages: MetadataRoute.Sitemap = [
    { url: SITE_URL + "/playbooks", lastModified: editorialUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: SITE_URL + "/playbooks/ai-skill-canvas", lastModified: editorialUpdated, changeFrequency: "monthly", priority: 0.8 },
    ...EDITIONS.filter(edition => edition.open).map(edition => ({ url: SITE_URL + edition.href, lastModified: new Date("2026-12-26"), changeFrequency: "yearly" as const, priority: 0.8 })),
    ...TOPICS.map(topic => ({ url: SITE_URL + topicHref(topic.slug), lastModified: editorialUpdated, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
  const editorialPaths = new Set(["", "/frozentruth", "/research", "/library", "/projects", "/projects/ai-governance-agent"]);
  return [...staticPages, ...editorialPages, ...projectPages, ...coursePages, ...controlPages].map((page) => ({
    ...page,
    lastModified: editorialPaths.has(page.url.slice(SITE_URL.length)) ? editorialUpdated : workshopPaths.has(page.url.slice(SITE_URL.length)) ? workshopUpdated : refreshedPaths.has(page.url.slice(SITE_URL.length)) || page.url.startsWith(`${SITE_URL}/agents/`)
      ? reviewed
      : page.lastModified,
  }));
}
