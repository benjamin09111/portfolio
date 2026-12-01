import type { Portfolio } from "./portfolio-schema";

const projectOrder: Record<Portfolio["projects"][number]["category"], number> =
  { agent: 0, saas: 1, research: 2 };

/** Explicit allowlist: new server-side fields are never serialized by default. */
export function toPublicHome(p: Portfolio) {
  return {
    name: p.name,
    role: p.role,
    positioning: p.positioning,
    location: p.location,
    email: p.email,
    phone: p.phone,
    github: p.github,
    linkedin: p.linkedin,
    cv: p.cv,
    about: p.about,
    metrics: p.metrics,
    skills: p.skills,
    background: p.background,
    experience: p.experience,
    education: p.education,
    certifications: p.certifications,
    notes: p.notes,
    contactCta: p.contactCta,
    logistics: p.logistics,
    projects: [...p.projects]
      .sort((a, b) => projectOrder[a.category] - projectOrder[b.category])
      .map(
        ({
          slug,
          category,
          title,
          problem,
          stack,
          metrics,
          demo,
          repo,
          active,
        }) => ({
          slug,
          category,
          title,
          problem,
          stack,
          metrics,
          demo,
          repo,
          active: Boolean(active),
        }),
      ),
  };
}

export type PublicHome = ReturnType<typeof toPublicHome>;
