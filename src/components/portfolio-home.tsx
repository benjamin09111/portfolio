"use client";
import { useRef } from "react";
import type { PublicHome } from "@/lib/public-home";
import type { Language } from "@/lib/types";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import { usePortfolioLanguage } from "@/hooks/use-portfolio-language";
import { MetricList } from "@/components/metric-list";
import { CopyEmail } from "@/components/copy-email";
import { IntroActions, AboutDialog } from "@/components/intro-actions";
import translations from "@/data/translations.json";

export function PortfolioHome({
  content,
}: {
  content: Record<Language, PublicHome>;
}) {
  const { language, changeLanguage } = usePortfolioLanguage();
  const p = content[language];
  const aboutDialogRef = useRef<HTMLDialogElement>(null);
  const handleOpenAbout = () => {
    aboutDialogRef.current?.showModal();
  };
  const projects = p.projects;
  const profileLinks = [
    ...(p.cv ? [{ label: "CV (PDF)", href: p.cv }] : []),
    ...(p.email ? [{ label: p.email, href: `mailto:${p.email}` }] : []),
  ];
  const t = translations[language];
  const initials = p.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <main id="main" className="portfolio">
      <PortfolioNavbar
        name={p.name}
        cv={p.cv}
        language={language}
        onLanguageChange={changeLanguage}
        linkedin={p.linkedin}
        github={p.github}
        onOpenAbout={handleOpenAbout}
      />
      <header className="intro">
        <div className="intro-heading">
          <div className="intro-identity">
            <span className="avatar" aria-hidden="true">
              {initials}
            </span>
            <h1>
              {p.name} <span>{p.role}</span>
            </h1>
          </div>
          <IntroActions
            className="header-actions"
            linkedin={p.linkedin}
            github={p.github}
            labels={t.actions}
            onOpenAbout={handleOpenAbout}
          />
        </div>
        {(p.positioning || p.location) && (
          <p className="positioning">
            {p.positioning} {p.location}
          </p>
        )}
        <div className="profile-links">
          {profileLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
              <span aria-hidden="true"> ↗</span>
            </a>
          ))}
        </div>
      </header>
      <section className="evidence" aria-labelledby="evidence-heading">
        <h2 id="evidence-heading" className="eyebrow">
          {t.results}
        </h2>
        <MetricList metrics={p.metrics} sourceLabel={t.source} />
      </section>
      <section
        id="projects"
        className="section"
        aria-labelledby="projects-heading"
      >
        <div className="section-title">
          <span className="index">01</span>
          <h2 id="projects-heading">{t.selectedProjects}</h2>
          <span className="section-aside">{t.focus}</span>
        </div>
        {projects.map((project, i) => (
          <article className="project" key={project.slug}>
            <div className="project-header">
              <p className="eyebrow">
                0{i + 1} / {t.categories[project.category]}
              </p>
              {project.active && (
                <span className="project-status">
                  <span className="project-status-dot" aria-hidden="true" />
                  {t.inDevelopment}
                </span>
              )}
            </div>
            <h3>
              <a href={`/projects/${project.slug}`}>{project.title}</a>
            </h3>
            <p>{project.problem}</p>
            <p className="stack">Stack: {project.stack.join(" · ")}</p>
            <MetricList metrics={project.metrics} sourceLabel={t.source} />
            <div className="project-links">
              {project.demo && <a href={project.demo}>{t.demo} ↗</a>}
              {project.repo && <a href={project.repo}>{t.repository} ↗</a>}
              <a href={`/projects/${project.slug}`}>{t.writeup} →</a>
            </div>
          </article>
        ))}
      </section>
      <section id="skills" className="section" aria-labelledby="skills-heading">
        <div className="section-title">
          <span className="index">02</span>
          <h2 id="skills-heading">{t.skills}</h2>
        </div>
        <dl className="skills">
          {p.skills.map((skill) => (
            <div key={skill.category}>
              <dt>{skill.category}</dt>
              <dd>{skill.description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section
        id="experience"
        className="section"
        aria-labelledby="experience-heading"
      >
        <div className="section-title">
          <span className="index">03</span>
          <h2 id="experience-heading">{t.experience}</h2>
        </div>
        {p.background && <p>{p.background}</p>}
        {p.experience.map((item) => (
          <article
            className="experience"
            key={`${item.company}-${item.period}`}
          >
            <p className="eyebrow">{item.period}</p>
            <h3>
              {item.role} · {item.company}
            </h3>
            <p>{item.summary}</p>
          </article>
        ))}
      </section>
      <section
        id="education"
        className="section"
        aria-labelledby="education-heading"
      >
        <div className="section-title">
          <span className="index">04</span>
          <h2 id="education-heading">{t.education}</h2>
          <span className="section-aside">{t.educationAside}</span>
        </div>
        {p.education.map((item) => (
          <article
            className="experience"
            key={`${item.institution}-${item.period}`}
          >
            <p className="eyebrow">{item.period}</p>
            <h3>
              {item.title} · {item.institution}
            </h3>
            {item.details && <p>{item.details}</p>}
          </article>
        ))}
        {p.certifications.length > 0 && (
          <>
            <h3 className="subsection-title">{t.certifications}</h3>
            <dl className="skills">
              {p.certifications.map((group) => (
                <div key={group.issuer}>
                  <dt>
                    {group.issuer} <span className="muted">· {group.year}</span>
                  </dt>
                  <dd>{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </section>
      {p.notes.length > 0 && (
        <section className="section" aria-labelledby="writing-heading">
          <div className="section-title">
            <h2 id="writing-heading">{t.writing}</h2>
          </div>
          {p.notes.map((note) => (
            <article key={note.href}>
              <h3>
                <a href={note.href}>{note.title} ↗</a>
              </h3>
              <p>{note.summary}</p>
            </article>
          ))}
        </section>
      )}
      <section
        id="contact"
        className="section contact"
        aria-labelledby="contact-heading"
      >
        <h2 id="contact-heading">{t.contactLogistics}</h2>
        <p className="contact-cta">{p.contactCta}</p>
        {p.email && (
          <div className="contact-email">
            <a className="email" href={`mailto:${p.email}`}>
              {p.email}
            </a>
            <CopyEmail
              email={p.email}
              labels={{
                copy: t.copyEmail,
                copied: t.copiedEmail,
                failed: t.copyFailed,
              }}
            />
          </div>
        )}
        <div className="profile-links">
          {p.linkedin && (
            <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span aria-hidden="true"> ↗</span>
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              GitHub<span aria-hidden="true"> ↗</span>
            </a>
          )}
          {p.phone && (
            <a href={`tel:${p.phone.replaceAll(" ", "")}`}>{p.phone}</a>
          )}
          {p.cv && (
            <a href={p.cv} download>
              {t.download}
              <span aria-hidden="true"> ↓</span>
            </a>
          )}
        </div>
        {p.logistics.length > 0 && (
          <p className="muted">{p.logistics.join(" · ")}</p>
        )}
      </section>
      <footer>
        <span>
          {p.name} · {p.role}
        </span>
        <div>
          <a href="/portfolio.md">{t.plainText}</a>
          <a href="/llms.txt">llms.txt</a>
        </div>
      </footer>
      <AboutDialog
        dialogRef={aboutDialogRef}
        about={p.about}
        closeLabel={t.actions.close}
      />
    </main>
  );
}
