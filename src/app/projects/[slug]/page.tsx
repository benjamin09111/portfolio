import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio, portfolios, projects } from "@/lib/portfolio";
import { CaseStudy } from "@/components/case-study";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.problem,
    alternates: portfolio.url
      ? { canonical: `/projects/${project.slug}` }
      : undefined,
    openGraph: { title: project.title, description: project.problem },
    twitter: { title: project.title, description: project.problem },
  };
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const en = portfolios.en.projects.find((p) => p.slug === slug);
  const es = portfolios.es.projects.find((p) => p.slug === slug);
  if (!en || !es) notFound();
  return <CaseStudy name={portfolio.name} content={{ en, es }} />;
}
