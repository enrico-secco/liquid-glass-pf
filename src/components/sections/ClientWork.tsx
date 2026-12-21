import { caseStudyHref, getClientWork, type ClientProject } from "@/content/client-work";
import type { Locale } from "@/content/i18n";
import Reveal from "@/components/primitives/Reveal";
import ShowcaseVisual from "@/components/work/ShowcaseVisual";
import SectionHeading from "@/components/sections/SectionHeading";
import { PressChip } from "@/components/primitives/glass-press";

/** Section heading shared by both variants: its own chapter (02), apart
 *  from the employer projects in "Selected work", with a live signal. */
export function ClientWorkHeading({ lang }: { lang: Locale }) {
  const { copy } = getClientWork(lang);
  return (
    <>
      <SectionHeading index="02" title={copy.sectionTitle} />
      <Reveal>
        <p className="mt-6 max-w-xl leading-relaxed text-(--muted)">
          {copy.intro}
        </p>
      </Reveal>
    </>
  );
}

export function ClientProjectMeta({
  project,
  variant,
  lang,
}: {
  project: ClientProject;
  variant?: "memphis";
  lang: Locale;
}) {
  const { copy } = getClientWork(lang);
  return (
    <div>
      <p className="font-mono text-[12px] text-(--accent)">{project.type}</p>
      <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
        {project.client}
      </h3>
      <p className="mt-4 max-w-md leading-relaxed text-(--muted)">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.slice(0, 5).map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <PressChip
          href={caseStudyHref(project.slug, variant, lang)}
          className="py-2 text-[13px] font-medium transition-colors duration-300 hover:text-(--fg)"
        >
          {copy.readCaseStudy} <span aria-hidden className="text-(--accent)">→</span>
        </PressChip>
        <a
          href={project.url}
          target="_blank"
          rel="noopener"
          className="px-2 py-2 text-[13px] text-(--muted) underline-offset-4 transition-colors duration-300 hover:text-(--fg) hover:underline"
        >
          {copy.visitSite} <span aria-hidden>↗</span>
        </a>
      </div>
    </div>
  );
}

/**
 * Variant A — "Client work · live". Follows Selected work: real product
 * imagery in frames (the brightest objects in the dark room), alternating
 * sides so the two projects don't read as a template.
 */
export default function ClientWork({ lang }: { lang: Locale }) {
  const { projects } = getClientWork(lang);
  return (
    <section id="client-work" className="px-6 py-32 sm:px-12 lg:px-24 lg:py-44">
      <div className="mx-auto max-w-6xl">
        <ClientWorkHeading lang={lang} />
        <div className="work-list mt-16 space-y-28 lg:mt-20 lg:space-y-40">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.slug} delay={0.05}>
                <article className="project relative grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
                  {/* Warm anchor light behind the frame */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -top-[10%] h-[80%] w-[55%] rounded-full ${
                      flip ? "right-0" : "left-0"
                    }`}
                    style={{
                      background: flip
                        ? "radial-gradient(closest-side, rgba(96,124,220,0.14), transparent 70%)"
                        : "radial-gradient(closest-side, rgba(227,178,113,0.13), transparent 70%)",
                    }}
                  />
                  <div className={`relative lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
                    <ShowcaseVisual project={project} phoneSide={flip ? "left" : "right"} lang={lang} />
                  </div>
                  <div className={`relative lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                    <ClientProjectMeta project={project} lang={lang} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
