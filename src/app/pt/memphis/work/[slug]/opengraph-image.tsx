import { renderCaseStudyOg } from "@/components/work/case-study-og";
import { clientProjects } from "@/content/client-work";
import { site } from "@/content/content";

export const alt = `Estudo de caso de cliente — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return clientProjects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderCaseStudyOg(slug, "pt");
}
