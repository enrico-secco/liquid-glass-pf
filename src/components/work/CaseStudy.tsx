import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import AmbientLight from "@/components/AmbientLight";
import VariantSwitch from "@/components/VariantSwitch";
import Environment from "@/components/memphis/Environment";
import { Circle, Dots, Ring, Semi, Triangle, ZigZag } from "@/components/memphis/MemphisShape";
import GlassSurface from "@/components/primitives/GlassSurface";
import { GlassPressLayer } from "@/components/primitives/glass-press";
import Reveal from "@/components/primitives/Reveal";
import LivePreview from "@/components/work/LivePreview";
import { BrowserShot, PhoneFrame } from "@/components/work/Frames";
import {
  backToWorkHref,
  caseStudyHref,
  getClientWork,
  type CaseStudyVariant,
  type ClientProject,
  type Feature,
} from "@/content/client-work";
import { site } from "@/content/content";
import {
  getContent,
  languageAlternates,
  localeMeta,
  localizedPath,
  type Locale,
  type PagePath,
} from "@/content/i18n";

/**
 * Case study for a live client site, shared by both worlds:
 *   /work/<slug>          — Variant A, the dark editorial room
 *   /memphis/work/<slug>  — Variant B, the same page inside Neo-Memphis
 * and the same two under /pt for Portuguese.
 * Same content and structure; the variant only changes the treatment
 * (tokens via the .memphis scope, frame offset colors, geometry).
 */

type V = { variant: CaseStudyVariant; lang: Locale };

const casePath = (slug: string, variant: CaseStudyVariant): PagePath =>
  variant === "memphis" ? `/memphis/work/${slug}` : `/work/${slug}`;

const LABEL = "font-mono text-[11px] uppercase tracking-[0.18em] text-(--faint)";

/** Hairlines: white on the dark room, ink on cream. */
const RULE = {
  glass: "border-white/8",
  memphis: "border-(--fg)/15",
} as const;

/** Memphis frame offset blocks rotate through the palette so consecutive
 *  frames never repeat a color. */
const M_COLORS = ["var(--m-yellow)", "var(--m-blue)", "var(--m-teal)", "var(--m-pink)"];
const M_STAT_COLORS = ["var(--accent)", "var(--m-blue)", "var(--m-teal)", "var(--fg)"];

const frameShadow = (variant: CaseStudyVariant, i: number): CSSProperties | undefined =>
  variant === "memphis"
    ? ({ "--frame-shadow": M_COLORS[i % M_COLORS.length] } as CSSProperties)
    : undefined;

const phoneShadow = (variant: CaseStudyVariant, i: number): CSSProperties | undefined =>
  variant === "memphis"
    ? ({ "--phone-shadow": M_COLORS[(i + 1) % M_COLORS.length] } as CSSProperties)
    : undefined;

export function caseStudyMetadata(
  project: ClientProject | undefined,
  variant: CaseStudyVariant,
  lang: Locale,
): Metadata {
  if (!project) return {};
  const { copy } = getClientWork(lang);
  const url = caseStudyHref(project.slug, variant, lang);
  const other: Locale = lang === "en" ? "pt" : "en";
  return {
    title: `${project.client} — ${copy.caseStudy}${variant === "memphis" ? " · Neo-Memphis" : ""}`,
    description: project.summary,
    alternates: {
      canonical: url,
      languages: languageAlternates(casePath(project.slug, variant)),
    },
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      url,
      type: "article",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: [localeMeta[other].ogLocale],
    },
  };
}

function Header({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  const { ui } = getContent(lang);
  const other: Locale = lang === "en" ? "pt" : "en";
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="glass flex items-center gap-0.5 rounded-full py-1.5 pl-4 pr-1.5 sm:gap-1 sm:pl-5">
        <GlassPressLayer />
        <Link
          href={localizedPath(lang, variant === "memphis" ? "/memphis" : "/")}
          className="mr-2 text-sm font-medium tracking-tight sm:mr-3"
        >
          {site.name.split(" ").map((w) => w[0]).join("")}
          <span className="text-(--accent)">.</span>
          <span className="sr-only"> {site.name}</span>
        </Link>
        <a
          href={backToWorkHref(variant, lang)}
          className="whitespace-nowrap rounded-full px-2.5 py-2 text-[12.5px] text-(--muted) transition-colors duration-300 hover:text-(--fg) sm:px-4 sm:text-[13px]"
        >
          <span aria-hidden>← </span>
          {copy.backToWork}
        </a>
        <a
          href={project.url}
          target="_blank"
          rel="noopener"
          className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[12.5px] transition-colors duration-300 sm:px-4 sm:text-[13px] ${
            variant === "memphis" ? "bg-(--fg)/6 hover:bg-(--fg)/10" : "bg-white/8 hover:bg-white/12"
          }`}
        >
          {copy.visitSite} <span aria-hidden className="text-(--accent)">↗</span>
        </a>
        <span aria-hidden className="mx-0.5 h-4 w-px bg-(--faint) opacity-40 sm:mx-1" />
        {/* The other language is another root layout: a plain anchor. */}
        <a
          href={caseStudyHref(project.slug, variant, other)}
          hrefLang={localeMeta[other].htmlLang}
          lang={localeMeta[other].htmlLang}
          title={ui.language.switchLabel}
          className="block rounded-full px-2 py-2 font-mono text-[11px] tracking-[0.12em] text-(--muted) transition-colors duration-300 hover:text-(--fg) sm:px-3"
        >
          {ui.language.switchTo}
          <span className="sr-only">, {ui.language.switchLabel}</span>
        </a>
      </nav>
    </header>
  );
}

function Hero({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  const memphis = variant === "memphis";
  const meta = [
    [copy.meta.client, project.client],
    [copy.meta.year, project.year],
    [copy.meta.role, project.role],
    [copy.meta.type, project.type],
  ] as const;
  return (
    <section className="px-6 pt-36 sm:px-12 lg:px-24 lg:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-(--muted)">
          {copy.eyebrow}
        </p>
        <h1
          className={
            memphis
              ? "mt-6 max-w-4xl text-[clamp(2.5rem,6.6vw,5.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]"
              : "mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.035em]"
          }
        >
          {project.client}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-(--muted) sm:text-xl">
          {project.summary}
        </p>

        <div className="relative mt-14 lg:mt-20" style={frameShadow(variant, 0)}>
          {memphis ? (
            <>
              {/* Geometry peeking out from behind the hero frame */}
              <Circle size={200} color="var(--m-pink)" className="m-bob absolute -left-14 -top-14 hidden sm:block" />
              <ZigZag width={140} color="var(--accent)" className="absolute -top-9 right-[12%] hidden sm:block" />
              <Ring size={130} thickness={16} color="var(--m-blue)" className="m-drift absolute -bottom-14 -right-10 hidden lg:block" />
            </>
          ) : (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-[15%] h-[80%] rounded-full"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(227,178,113,0.14), transparent 70%)",
              }}
            />
          )}
          <div className="relative">
            {project.livePreview ? (
              <LivePreview
                project={project}
                labels={{
                  open: copy.livePreview.open,
                  hint: copy.livePreview.hint,
                  close: copy.livePreview.close,
                  frameTitle: copy.livePreview.frameTitle(project.domain),
                }}
              />
            ) : (
              <BrowserShot
                shot={project.cover.desktop}
                address={project.domain}
                sizes="(min-width: 1280px) 1150px, 100vw"
                eager
              />
            )}
          </div>
        </div>

        {/* Meta row on glass, overlapping the hero visual */}
        <div className="relative z-10 -mt-6 sm:mx-8 lg:-mt-12 lg:mx-14">
          <GlassSurface
            className={`p-6 sm:p-7 ${memphis ? "glass-dense" : ""}`}
            style={{ borderRadius: "22px" }}
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-6">
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt className={LABEL}>{label}</dt>
                  <dd className="mt-1.5 text-sm leading-snug">{value}</dd>
                </div>
              ))}
              <div className="col-span-2">
                <dt className={LABEL}>{copy.meta.site}</dt>
                <dd className="mt-1.5 text-sm">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="text-(--accent) underline-offset-4 hover:underline"
                  >
                    <span className="break-all">{project.domain}</span>&nbsp;<span aria-hidden>↗</span>
                  </a>
                </dd>
              </div>
            </dl>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
}

function Stats({ project, variant }: { project: ClientProject } & V) {
  const memphis = variant === "memphis";
  return (
    <section className="px-6 pt-24 sm:px-12 lg:px-24 lg:pt-32">
      <Reveal className="mx-auto max-w-6xl">
        <dl
          className={`grid gap-x-10 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-4 ${
            memphis ? "border-t-2 border-(--fg)" : `border-t ${RULE.glass}`
          }`}
        >
          {project.stats.map((s, i) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                {memphis && (
                  <span
                    aria-hidden
                    className="mb-4 block h-2 w-10 rounded-full"
                    style={{ background: M_COLORS[i % M_COLORS.length] }}
                  />
                )}
                <span
                  className={`block whitespace-nowrap text-[clamp(2rem,3.4vw,2.75rem)] tracking-[-0.03em] ${
                    memphis ? "font-bold" : "font-medium"
                  }`}
                  style={memphis ? { color: M_STAT_COLORS[i % M_STAT_COLORS.length] } : undefined}
                >
                  {s.value}
                </span>
                <span className="mt-2 block max-w-[16rem] text-sm leading-relaxed text-(--muted)">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Context({ project, lang }: { project: ClientProject; lang: Locale }) {
  const { copy } = getClientWork(lang);
  return (
    <section className="px-6 pt-28 sm:px-12 lg:px-24 lg:pt-40">
      <Reveal className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <h2 className={`${LABEL} lg:col-span-3 lg:pt-2`}>{copy.sections.context}</h2>
        <div className="space-y-6 lg:col-span-8">
          {project.context.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[clamp(1.3rem,2.4vw,1.85rem)] leading-[1.4] tracking-[-0.015em]"
                  : "text-lg leading-relaxed text-(--muted)"
              }
            >
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function FeatureText({ feature }: { feature: Feature }) {
  return (
    <div>
      <p className="font-mono text-[12px] text-(--accent)">{feature.kicker}</p>
      <h3 className="mt-3 text-2xl font-medium leading-tight tracking-tight sm:text-[2rem]">
        {feature.title}
      </h3>
      <p className="mt-5 leading-relaxed text-(--muted)">{feature.body}</p>
      {feature.link && (
        <a
          href={feature.link.href}
          target="_blank"
          rel="noopener"
          className="chip mt-7 py-2 text-[13px] font-medium text-(--fg) transition-colors duration-300"
        >
          {feature.link.label} <span aria-hidden className="text-(--accent)">↗</span>
        </a>
      )}
    </div>
  );
}

/** One small Memphis form behind each feature visual, rotating through the
 *  vocabulary so neighbouring sections don't repeat. */
function FeatureGeometry({ i, flip }: { i: number; flip: boolean }) {
  const side = flip ? "-right-8" : "-left-8";
  switch (i % 4) {
    case 0:
      return <Dots size={150} color="rgba(27,29,46,0.28)" className={`absolute -top-10 ${side} hidden sm:block`} />;
    case 1:
      return <Semi size={150} color="var(--m-teal)" className={`m-bob absolute -top-12 ${side} hidden rotate-[-14deg] sm:block`} />;
    case 2:
      return <Triangle size={120} color="var(--m-yellow)" className={`m-bob-late absolute -top-10 ${side} hidden rotate-[8deg] sm:block`} />;
    default:
      return <Circle size={130} color="var(--m-pink)" className={`m-bob absolute -top-12 ${side} hidden sm:block`} />;
  }
}

function FeatureBlock({
  feature,
  flip,
  index,
  domain,
  variant,
}: { feature: Feature; flip: boolean; index: number; domain: string } & V) {
  const memphis = variant === "memphis";
  const hasVisual = Boolean(feature.desktop || feature.mobile);

  // Text-only features (no capture yet): a narrow editorial column.
  if (!hasVisual) {
    return (
      <Reveal className={`max-w-xl ${flip ? "lg:ml-auto" : "lg:ml-[8%]"}`}>
        <FeatureText feature={feature} />
      </Reveal>
    );
  }

  // The 3D page: a dark panel, the render as the hero of it. In Memphis it
  // stays dark — a night scene framed in ink with a hard offset block.
  if (feature.highlight && feature.desktop) {
    return (
      <Reveal>
        <div className="relative">
          {memphis && (
            <>
              <Circle size={170} color="var(--m-yellow)" className="m-bob absolute -right-10 -top-14 hidden sm:block" />
              <ZigZag width={150} color="var(--m-blue)" className="absolute -bottom-10 left-[30%] hidden sm:block" />
            </>
          )}
          <div
            className={`relative overflow-hidden rounded-[28px] bg-[#07070a] ${
              memphis
                ? "border-2 border-(--fg) shadow-[12px_12px_0_var(--accent)]"
                : "border border-white/10"
            }`}
          >
            <BrowserShot
              shot={feature.desktop}
              address={feature.path ?? domain}
              sizes="(min-width: 1280px) 1150px, 100vw"
              className="rounded-none border-0 shadow-none"
            />
            <div className="relative z-10 -mt-24 p-4 sm:-mt-32 sm:p-8 lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:max-w-md lg:p-0">
              <GlassSurface className="glass-dense p-7 sm:p-8" style={{ borderRadius: "22px" }}>
                <FeatureText feature={feature} />
              </GlassSurface>
            </div>
          </div>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div
          className={`relative pb-10 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
          style={frameShadow(variant, index + 1)}
        >
          {memphis && <FeatureGeometry i={index} flip={flip} />}
          {feature.desktop && (
            <div className="relative">
              <BrowserShot
                shot={feature.desktop}
                address={feature.path ?? domain}
                sizes="(min-width: 1280px) 680px, (min-width: 1024px) 58vw, 100vw"
              />
            </div>
          )}
          {feature.mobile && (
            <div
              className={`absolute bottom-0 w-[26%] min-w-[90px] max-w-[170px] ${
                flip ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6"
              }`}
            >
              <PhoneFrame shot={feature.mobile} sizes="170px" style={phoneShadow(variant, index + 1)} />
            </div>
          )}
        </div>
        <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <FeatureText feature={feature} />
        </div>
      </div>
    </Reveal>
  );
}

function Features({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  let visualIndex = 0;
  return (
    <section className="px-6 pt-28 sm:px-12 lg:px-24 lg:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className={LABEL}>{copy.sections.built}</h2>
        </Reveal>
        <div className="mt-14 space-y-24 lg:space-y-36">
          {project.features.map((f) => {
            const index = visualIndex++;
            return (
              <FeatureBlock
                key={f.id}
                feature={f}
                flip={index % 2 === 1}
                index={index}
                domain={project.domain}
                variant={variant}
                lang={lang}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  const rule = RULE[variant];
  return (
    <section className="px-6 pt-28 sm:px-12 lg:px-24 lg:pt-40">
      <Reveal className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 className={`${LABEL} lg:pt-2`}>
            {project.architecture ? copy.sections.architecture : copy.sections.stack}
          </h2>
        </div>
        <div className="lg:col-span-9">
          {project.architecture && (
            <dl
              className={`divide-y border-y ${rule} ${
                variant === "memphis" ? "divide-(--fg)/15" : "divide-white/8"
              }`}
            >
              {project.architecture.map((a) => (
                <div key={a.label} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <dt className="font-mono text-[12px] text-(--accent) sm:pt-0.5">{a.label}</dt>
                  <dd className="leading-relaxed text-(--muted)">{a.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className={`flex flex-wrap gap-2 ${project.architecture ? "mt-8" : ""}`}>
            {project.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Phones({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  if (project.phones.length < 2) return null;
  return (
    <section className="pt-28 lg:pt-40">
      <div className="mx-auto max-w-6xl px-6 sm:px-12 lg:px-0">
        <Reveal>
          <h2 className={LABEL}>{copy.sections.phones}</h2>
        </Reveal>
      </div>
      <Reveal>
        <ul className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 sm:px-12 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {project.phones.map((shot, i) => (
            <li
              key={shot.src}
              className={`w-[62vw] max-w-[240px] shrink-0 snap-center lg:w-auto lg:max-w-none ${
                i % 2 === 1 ? "lg:mt-16" : ""
              } ${variant === "memphis" ? "pr-2" : ""}`}
            >
              <PhoneFrame
                shot={shot}
                sizes="(min-width: 1024px) 270px, 62vw"
                style={phoneShadow(variant, i)}
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function NextProject({ project, variant, lang }: { project: ClientProject } & V) {
  const { copy } = getClientWork(lang);
  const memphis = variant === "memphis";
  const { projects } = getClientWork(lang);
  const i = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <section className="px-6 pb-24 pt-32 sm:px-12 lg:px-24 lg:pt-44">
      <div
        className={`relative mx-auto max-w-6xl pt-12 ${
          memphis ? "border-t-2 border-(--fg)" : `border-t ${RULE.glass}`
        }`}
      >
        {memphis && (
          <Semi size={170} color="var(--m-yellow)" className="m-drift absolute -top-24 right-[6%] hidden rotate-[16deg] sm:block" />
        )}
        <Link href={caseStudyHref(next.slug, variant, lang)} className="group relative block">
          <p className={LABEL}>{copy.nextProject}</p>
          <p
            className={`mt-4 text-[clamp(2rem,5vw,3.8rem)] leading-[1.05] tracking-[-0.03em] transition-colors duration-500 group-hover:text-(--accent) ${
              memphis ? "font-bold uppercase" : "font-medium"
            }`}
          >
            {next.client} <span aria-hidden>→</span>
          </p>
          <p className="mt-3 max-w-xl text-(--muted)">{next.summary}</p>
        </Link>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-(--muted)">
          <a href={backToWorkHref(variant, lang)} className="transition-colors duration-300 hover:text-(--fg)">
            <span aria-hidden>← </span>
            {copy.backToWork}
          </a>
          <span className="font-mono text-[12px] text-(--faint)">
            {site.name} · {site.role}
          </span>
        </div>
      </div>
    </section>
  );
}

/** meta → stats → context → what was built → architecture → phones → next. */
export default function CaseStudy({ project, variant, lang }: { project: ClientProject } & V) {
  const body = (
    <>
      <Header project={project} variant={variant} lang={lang} />
      {/* Memphis: content sits above the fixed Environment layer. The x clip
          keeps offset frames and phones at the edge from adding a sideways
          scroll on narrow phones (clip, unlike hidden, keeps sticky working). */}
      <main className={variant === "memphis" ? "relative z-10 overflow-x-clip" : "overflow-x-clip"}>
        <Hero project={project} variant={variant} lang={lang} />
        <Stats project={project} variant={variant} lang={lang} />
        <Context project={project} lang={lang} />
        <Features project={project} variant={variant} lang={lang} />
        <Architecture project={project} variant={variant} lang={lang} />
        <Phones project={project} variant={variant} lang={lang} />
        <NextProject project={project} variant={variant} lang={lang} />
      </main>
      <VariantSwitch
        lang={lang}
        current={variant}
        hrefs={{
          glass: caseStudyHref(project.slug, "glass", lang),
          memphis: caseStudyHref(project.slug, "memphis", lang),
        }}
      />
    </>
  );

  if (variant === "memphis") {
    return (
      <div className="memphis relative min-h-screen">
        <Environment quiet />
        {body}
      </div>
    );
  }
  return (
    <>
      <AmbientLight />
      {body}
    </>
  );
}
