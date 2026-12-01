import "server-only";
import raw from "@/data/portfolio.json";
import translations from "@/data/translations.json";
import {
  localize,
  portfolioSchema,
  projectOrder,
} from "@/lib/portfolio-schema";

const source = portfolioSchema.parse(raw);
/** Content per language. Server-only outputs (SEO, Markdown, llms.txt) use English. */
export const portfolios = {
  en: localize(source, "en"),
  es: localize(source, "es"),
};
export const portfolio = portfolios.en;
export const projects = [...portfolio.projects].sort(
  (a, b) => projectOrder[a.category] - projectOrder[b.category],
);
export const profileLinks = [
  { label: "GitHub", href: portfolio.github },
  { label: "CV (PDF)", href: portfolio.cv },
  {
    label: portfolio.email ?? "Email",
    href: portfolio.email ? `mailto:${portfolio.email}` : null,
  },
  { label: "LinkedIn", href: portfolio.linkedin },
].filter((link): link is { label: string; href: string } => Boolean(link.href));
export const writeupLabels = translations.en.caseStudy.sections;
function metricLine(m: (typeof portfolio.metrics)[number]) {
  const source = m.source ? ` [Source](${m.source})` : "";
  return `- ${m.value} — ${m.label}. ${m.context}${source}`;
}
export function portfolioMarkdown() {
  const p = portfolio;
  return (
    [
      `# ${p.name} — ${p.role}`,
      p.positioning,
      p.location,
      ...profileLinks.map((link) => `[${link.label}](${link.href})`),
      "## Highlights",
      ...p.metrics.map(metricLine),
      "## Selected projects",
      ...projects.flatMap((project) => [
        `### ${project.title}${project.active ? " (In development)" : ""}`,
        project.problem,
        `Stack: ${project.stack.join(", ")}.`,
        ...project.metrics.map(metricLine),
        [
          project.demo && `[Live demo](${project.demo})`,
          project.repo && `[Repository](${project.repo})`,
          `[Case study](/projects/${project.slug})`,
        ]
          .filter(Boolean)
          .join(" · "),
        ...Object.entries(writeupLabels).flatMap(([key, label]) => {
          const text = project.writeup[key as keyof typeof writeupLabels];
          return text ? [`#### ${label}`, text] : [];
        }),
      ]),
      "## Skills & focus",
      ...p.skills.flatMap((s) => [`### ${s.category}`, s.description]),
      "## Experience",
      p.background,
      ...p.experience.flatMap((e) => [
        `### ${e.role} · ${e.company}`,
        e.period,
        e.summary,
      ]),
      "## Education",
      ...p.education.flatMap((e) => [
        `### ${e.title} · ${e.institution}`,
        e.period,
        e.details,
      ]),
      "## Certifications",
      ...p.certifications.map(
        (c) => `- ${c.issuer} (${c.year}): ${c.items.join(", ")}`,
      ),
      ...(p.notes.length
        ? [
            "## Writing",
            ...p.notes.map((n) => `[${n.title}](${n.href}) — ${n.summary}`),
          ]
        : []),
      "## Contact & logistics",
      p.contactCta,
      p.email,
      p.phone,
      ...p.logistics,
    ]
      .filter(Boolean)
      .join("\n\n") + "\n"
  );
}
