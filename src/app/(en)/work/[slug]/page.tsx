import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy, { caseStudyMetadata } from "@/components/work/CaseStudy";
import { clientProjects, getClientProject } from "@/content/client-work";

// Only the known case studies exist; anything else is a 404 at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return clientProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return caseStudyMetadata(getClientProject(slug, "en"), "glass", "en");
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getClientProject(slug, "en");
  if (!project) notFound();
  return <CaseStudy project={project} variant="glass" lang="en" />;
}
