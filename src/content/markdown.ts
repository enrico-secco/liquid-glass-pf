import {
  site,
  hero,
  projects,
  experience,
  engineering,
  about,
} from "@/content/content";
import { cv } from "@/content/cv";
import { clientProjects, clientWorkCopy } from "@/content/client-work";

/**
 * Markdown rendition of the portfolio for LLMs and agents — served at
 * /index.md, /memphis.md, /llms.txt and to `Accept: text/markdown`
 * requests on "/". Built from content.ts, so it never drifts from the page.
 */
export function portfolioMarkdown(): string {
  const lines: string[] = [];
  const push = (...l: string[]) => lines.push(...l);

  push(
    `# ${site.name} — ${site.role}`,
    "",
    `> ${site.description}`,
    "",
    site.statement,
    "",
    `- Currently: ${hero.currently}`,
    `- Location: ${hero.location}`,
    `- Core stack: ${hero.stack.join(", ")}`,
    `- Email: ${site.email}`,
    ...site.socials.map((s) => `- ${s.label}: ${s.href}`),
    `- Website: ${site.url}`,
    `- Full CV: ${site.url}/cv.md (PDF: ${site.url}${site.cv})`,
    "",
    "## Highlights",
    "",
    ...hero.stats.map((s) => `- **${s.value}** ${s.label}`),
    "",
    "## Selected work",
    ""
  );

  for (const p of projects.filter((p) => !p.placeholder)) {
    const cs = p.caseStudy;
    push(
      `### ${p.title}`,
      "",
      p.description,
      "",
      `- Role: ${p.role}`,
      `- Tech: ${p.tech.join(", ")}`,
      `- Impact: ${p.impact}`,
      "",
      `**Problem.** ${cs.problem}`,
      "",
      `**Challenge.** ${cs.challenge}`,
      "",
      `**Decision.** ${cs.decision}`,
      "",
      `**Implementation.** ${cs.implementation}`,
      "",
      `**Result.** ${cs.result}`,
      ""
    );
  }

  push(`## ${clientWorkCopy.eyebrow}`, "", clientWorkCopy.intro, "");
  for (const p of clientProjects) {
    push(
      `### ${p.title}`,
      "",
      p.summary,
      "",
      `- Live site: ${p.url}`,
      `- Case study: ${site.url}/work/${p.slug}`,
      `- Year: ${p.year}`,
      `- Role: ${p.role}`,
      `- Type: ${p.type}`,
      `- Tech: ${p.tech.join(", ")}`,
      ...p.stats.map((s) => `- ${s.value}: ${s.label}`),
      "",
      ...p.context.flatMap((c) => [c, ""]),
      ...p.features.flatMap((f) => [`**${f.title}.** ${f.body}`, ""]),
      ...(p.architecture ?? []).map((a) => `- ${a.label}: ${a.value}`),
      ...(p.architecture ? [""] : [])
    );
  }

  push("## Experience", "");
  for (const job of experience) {
    push(
      `### ${job.role} — ${job.company} (${job.period})`,
      "",
      job.summary,
      "",
      ...job.highlights.map((h) => `- ${h}`),
      "",
      `Stack: ${job.stack.join(", ")}`,
      ""
    );
  }

  push(
    "## Skills",
    "",
    ...engineering.map((g) => `- **${g.category}:** ${g.items.join(", ")}`),
    "",
    "## About",
    "",
    about.lead,
    "",
    ...about.body.flatMap((p) => [p, ""]),
    ...about.facts.map((f) => `- ${f.label}: ${f.value}`),
    "",
    "## Contact",
    "",
    `Open to conversations about frontend engineering roles and projects — reach out at ${site.email}.`,
    ""
  );

  return lines.join("\n");
}

/** The full CV — more detail than the portfolio page (all bullets, education, languages). */
export function cvMarkdown(): string {
  const lines: string[] = [
    `# ${site.name} — CV`,
    "",
    `**${cv.headline}**`,
    "",
    `${site.email} · ${site.socials.map((s) => s.href.replace(/^https:\/\/(www\.)?/, "")).join(" · ")} · ${hero.location} · ${site.url.replace("https://", "")}`,
    "",
    "## Summary",
    "",
    cv.summary,
    "",
    "## Experience",
    "",
  ];
  for (const job of cv.experience) {
    const company = job.companyNote ? `${job.company} (${job.companyNote})` : job.company;
    lines.push(
      `### ${job.role} — ${company}`,
      "",
      `${job.location} · ${job.period}`,
      ""
    );
    if (job.intro) lines.push(job.intro, "");
    lines.push(...job.bullets.map((b) => `- ${b}`), "");
  }
  lines.push(
    "## Skills",
    "",
    ...cv.skills.map((s) => `- **${s.category}:** ${s.items}`),
    "",
    "## Education",
    "",
    ...cv.education.map(
      (e) => `- **${e.degree}** — ${e.school}, ${e.location} (${e.period})`
    ),
    "",
    "## Languages",
    "",
    ...cv.languages.map((l) => `- ${l.name}: ${l.level}`),
    "",
    "## Volunteering",
    "",
    ...cv.volunteering.flatMap((v) => [
      `### ${v.role} — ${v.org} (${v.period})`,
      "",
      v.description,
      "",
    ]),
    `PDF version: ${site.url}${site.cv}`,
    "",
    `Portfolio with case studies: ${site.url}/index.md`,
    ""
  );
  return lines.join("\n");
}

export function markdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Same URL serves HTML or Markdown depending on Accept (see next.config).
      Vary: "Accept",
    },
  });
}
