"use client";
import Link from "next/link";
import translations from "@/data/translations.json";
import { MetricList } from "@/components/metric-list";
import { usePortfolioLanguage } from "@/hooks/use-portfolio-language";
import type { Portfolio } from "@/lib/portfolio-schema";
import type { Language } from "@/lib/types";

type Project = Portfolio["projects"][number];
type SectionKey = keyof typeof translations.en.caseStudy.sections;

export function CaseStudy({
  name,
  content,
}: {
  name: string;
  content: Record<Language, Project>;
}) {
  const { language } = usePortfolioLanguage();
  const project = content[language];
  const t = translations[language];
  const c = t.caseStudy;
  return (
    <main id="main" className="portfolio writeup">
      <Link href="/#projects">← {c.back}</Link>
      <header>
        <div className="project-heading-meta">
          <p className="eyebrow">
            {c.eyebrow} / {t.categories[project.category]}
          </p>
          {project.active && (
            <span className="project-status">
              <span className="project-status-dot" aria-hidden="true" />
              {t.inDevelopment}
            </span>
          )}
        </div>
        <h1>{project.title}</h1>
        <p>{project.problem}</p>
        <p className="stack">Stack: {project.stack.join(" · ")}</p>
        {(project.demo || project.repo) && (
          <div className="project-links">
            {project.demo && <a href={project.demo}>{t.demo} ↗</a>}
            {project.repo && <a href={project.repo}>{t.repository} ↗</a>}
          </div>
        )}
      </header>
      <section aria-labelledby="results">
        <h2 id="results">{c.highlights}</h2>
        <MetricList metrics={project.metrics} sourceLabel={t.source} />
      </section>
      {(Object.keys(c.sections) as SectionKey[]).map((key) => {
        const text = project.writeup[key];
        if (!text) return null;
        return (
          <section key={key} aria-labelledby={key}>
            <h2 id={key}>{c.sections[key]}</h2>
            <p>{text}</p>
          </section>
        );
      })}
      <footer>
        <Link href="/#contact">
          {c.contact} {name}
        </Link>
        <a href="/portfolio.md">{c.markdown}</a>
      </footer>
    </main>
  );
}
