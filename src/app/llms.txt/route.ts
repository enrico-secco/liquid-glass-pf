import { site, about } from "@/content/content";
import { clientProjects } from "@/content/client-work";
import { markdownResponse } from "@/content/markdown";

export const dynamic = "force-static";

/** llms.txt (llmstxt.org): a short Markdown index pointing agents at the full content. */
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    about.lead,
    "",
    "## Portfolio",
    "",
    `- [Full profile](${site.url}/index.md): work, case studies, experience, skills and contact in Markdown`,
    `- [CV](${site.url}/cv.md): full résumé — experience, skills, education, languages ([PDF](${site.url}${site.cv}))`,
    `- [Everything in one file](${site.url}/llms-full.txt): same content, for single-fetch ingestion`,
    "",
    "## Client work (live sites)",
    "",
    ...clientProjects.map(
      (p) => `- [${p.title}](${site.url}/work/${p.slug}): ${p.summary} Live at ${p.url}`
    ),
    "",
    "## Links",
    "",
    ...site.socials.map((s) => `- [${s.label}](${s.href})`),
    `- [Email](mailto:${site.email})`,
    "",
  ].join("\n");
  return markdownResponse(body);
}
