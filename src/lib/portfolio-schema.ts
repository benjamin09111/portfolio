import { z } from "zod";

const externalUrl = z
  .string()
  .url()
  .refine((value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Use an HTTPS URL without embedded credentials");
export const projectCategories = ["agent", "saas", "research"] as const;
export const projectOrder: Record<(typeof projectCategories)[number], number> =
  { agent: 0, saas: 1, research: 2 };

type Language = "en" | "es";
const text = z.string().min(1);
/** Every visitor-facing string is stored once per language. */
const localized = z.object({ en: text, es: text });
const localizedList = z.object({ en: z.array(text), es: z.array(text) });
const aboutContent = z.object({
  title: text,
  introduction: text,
  sections: z.array(z.object({ title: text, text })),
});
const metric = z.object({
  value: localized,
  label: localized,
  context: localized,
  source: externalUrl.optional(),
});
const project = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    category: z.enum(projectCategories),
    title: localized,
    problem: localized,
    stack: z.array(z.string()).min(1),
    metrics: z.array(metric).min(2).max(3),
    demo: externalUrl.optional(),
    repo: externalUrl.optional(),
    active: z.boolean().optional().default(false),
    isActive: z.boolean().optional(),
    writeup: z.object({
      context: localized,
      approach: localized,
      evaluation: localized.optional(),
      failures: localized.optional(),
      tradeoffs: localized.optional(),
      limitations: localized.optional(),
    }),
  })
  .transform((item) => ({
    ...item,
    active: Boolean(item.active || item.isActive),
  }));
export const portfolioSchema = z
  .object({
    name: text,
    role: localized,
    positioning: localized,
    description: localized,
    location: localized.nullable(),
    email: z.string().email().nullable(),
    phone: z
      .string()
      .regex(/^\+[0-9 ]{8,20}$/)
      .nullable(),
    github: externalUrl.nullable(),
    linkedin: externalUrl.nullable(),
    about: z.object({ en: aboutContent, es: aboutContent }),
    cv: z
      .string()
      .regex(/^\/[A-Za-z0-9-]+\.pdf$/)
      .nullable(),
    url: externalUrl.nullable(),
    knowsAbout: z.array(z.string()),
    metrics: z.array(metric).max(4),
    projects: z.array(project).max(3),
    skills: z.array(z.object({ category: localized, description: localized })),
    background: localized,
    experience: z.array(
      z.object({
        company: text,
        role: localized,
        period: localized,
        summary: localized,
      }),
    ),
    education: z.array(
      z.object({
        institution: text,
        title: localized,
        period: localized,
        details: localized.optional(),
      }),
    ),
    certifications: z.array(
      z.object({ issuer: text, year: text, items: localizedList }),
    ),
    notes: z
      .array(
        z.object({ title: localized, summary: localized, href: externalUrl }),
      )
      .max(3),
    contactCta: localized,
    logistics: localizedList,
  })
  .superRefine((data, ctx) => {
    if (
      new Set(data.projects.map((item) => item.slug)).size !==
      data.projects.length
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Project slugs must be unique",
      });
    }
  });

export type PortfolioSource = z.infer<typeof portfolioSchema>;
type Localized = z.infer<typeof localized>;
type Metric = z.infer<typeof metric>;

/** Flattens the bilingual source into plain strings for one language. */
export function localize(p: PortfolioSource, lang: Language) {
  const t = (value: Localized) => value[lang];
  const maybe = (value?: Localized) => (value ? value[lang] : undefined);
  const metricIn = (m: Metric) => ({
    value: t(m.value),
    label: t(m.label),
    context: t(m.context),
    source: m.source,
  });
  return {
    name: p.name,
    role: t(p.role),
    positioning: t(p.positioning),
    description: t(p.description),
    location: p.location ? t(p.location) : null,
    email: p.email,
    phone: p.phone,
    github: p.github,
    linkedin: p.linkedin,
    about: p.about[lang],
    cv: p.cv,
    url: p.url,
    knowsAbout: p.knowsAbout,
    metrics: p.metrics.map(metricIn),
    projects: p.projects.map((item) => ({
      slug: item.slug,
      category: item.category,
      title: t(item.title),
      problem: t(item.problem),
      stack: item.stack,
      metrics: item.metrics.map(metricIn),
      demo: item.demo,
      repo: item.repo,
      active: item.active,
      writeup: {
        context: t(item.writeup.context),
        approach: t(item.writeup.approach),
        evaluation: maybe(item.writeup.evaluation),
        failures: maybe(item.writeup.failures),
        tradeoffs: maybe(item.writeup.tradeoffs),
        limitations: maybe(item.writeup.limitations),
      },
    })),
    skills: p.skills.map((s) => ({
      category: t(s.category),
      description: t(s.description),
    })),
    background: t(p.background),
    experience: p.experience.map((e) => ({
      company: e.company,
      role: t(e.role),
      period: t(e.period),
      summary: t(e.summary),
    })),
    education: p.education.map((e) => ({
      institution: e.institution,
      title: t(e.title),
      period: t(e.period),
      details: maybe(e.details),
    })),
    certifications: p.certifications.map((c) => ({
      issuer: c.issuer,
      year: c.year,
      items: c.items[lang],
    })),
    notes: p.notes.map((n) => ({
      title: t(n.title),
      summary: t(n.summary),
      href: n.href,
    })),
    contactCta: t(p.contactCta),
    logistics: p.logistics[lang],
  };
}

export type Portfolio = ReturnType<typeof localize>;
