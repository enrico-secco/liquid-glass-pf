import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmbientLight from "@/components/AmbientLight";
import GlassSurface from "@/components/primitives/GlassSurface";
import Reveal from "@/components/primitives/Reveal";
import BackLink from "@/components/work/BackLink";
import LivePreview from "@/components/work/LivePreview";
import { BrowserShot, PhoneFrame } from "@/components/work/Frames";
import {
  clientProjects,
  clientWorkCopy,
  getClientProject,
  type ClientProject,
  type Feature,
} from "@/content/client-work";
import { site } from "@/content/content";

// Only the known case studies exist; anything else is a 404 at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return clientProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) return {};
  return {
    title: `${project.client} — case study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

const LABEL = "font-mono text-[11px] uppercase tracking-[0.18em] text-(--faint)";

function Header({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="glass flex items-center gap-1 rounded-full py-1.5 pl-5 pr-1.5">
        <Link href="/" className="mr-3 text-sm font-medium tracking-tight" aria-label={site.name}>
          {site.name.split(" ").map((w) => w[0]).join("")}
          <span className="text-(--accent)">.</span>
        </Link>
        <BackLink className="rounded-full px-3.5 py-2 text-[13px] text-(--muted) transition-colors duration-300 hover:text-(--fg) sm:px-4">
          <span aria-hidden>← </span>
          {copy.backToWork}
        </BackLink>
        <a
          href={project.url}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-white/8 px-3.5 py-2 text-[13px] transition-colors duration-300 hover:bg-white/12 sm:px-4"
        >
          {copy.visitSite} <span aria-hidden className="text-(--accent)">↗</span>
        </a>
      </nav>
    </header>
  );
}

function Hero({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
  const meta = [
    [copy.meta.client, project.client],
    [copy.meta.year, project.year],
    [copy.meta.role, project.role],
    [copy.meta.type, project.type],
  ] as const;
  return (
    <section className="px-6 pt-36 sm:px-12 lg:px-24 lg:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-(--muted)">
          <span className="live-dot" aria-hidden />
          {copy.eyebrow}
        </p>
        <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {project.client}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-(--muted) sm:text-xl">
          {project.summary}
        </p>

        <div className="relative mt-14 lg:mt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-[15%] h-[80%] rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(227,178,113,0.14), transparent 70%)",
            }}
          />
          {project.livePreview ? (
            <LivePreview project={project} />
          ) : (
            <BrowserShot
              shot={project.cover.desktop}
              address={project.domain}
              sizes="(min-width: 1280px) 1150px, 100vw"
              eager
            />
          )}
        </div>

        {/* Meta row on glass, overlapping the hero visual */}
        <div className="relative z-10 -mt-6 sm:mx-8 lg:-mt-12 lg:mx-14">
          <GlassSurface className="p-6 sm:p-7" style={{ borderRadius: "22px" }}>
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

function Stats({ project }: { project: ClientProject }) {
  return (
    <section className="px-6 pt-24 sm:px-12 lg:px-24 lg:pt-32">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="grid gap-x-10 gap-y-10 border-t border-white/8 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block whitespace-nowrap text-[clamp(2rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em]">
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

function Context({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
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

function FeatureBlock({ feature, flip, domain }: { feature: Feature; flip: boolean; domain: string }) {
  const hasVisual = Boolean(feature.desktop || feature.mobile);

  // Text-only features (no capture yet): a narrow editorial column.
  if (!hasVisual) {
    return (
      <Reveal className={`max-w-xl ${flip ? "lg:ml-auto" : "lg:ml-[8%]"}`}>
        <FeatureText feature={feature} />
      </Reveal>
    );
  }

  // The 3D page: full-bleed dark panel, the render as the hero of it.
  if (feature.highlight && feature.desktop) {
    return (
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#07070a]">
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
      </Reveal>
    );
  }

  return (
    <Reveal>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={`relative pb-10 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          {feature.desktop && (
            <BrowserShot
              shot={feature.desktop}
              address={feature.path ?? domain}
              sizes="(min-width: 1280px) 680px, (min-width: 1024px) 58vw, 100vw"
            />
          )}
          {feature.mobile && (
            <div
              className={`absolute bottom-0 w-[26%] min-w-[90px] max-w-[170px] ${
                flip ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6"
              }`}
            >
              <PhoneFrame shot={feature.mobile} sizes="170px" />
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

function Features({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
  let visualIndex = 0;
  return (
    <section className="px-6 pt-28 sm:px-12 lg:px-24 lg:pt-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className={LABEL}>{copy.sections.built}</h2>
        </Reveal>
        <div className="mt-14 space-y-24 lg:space-y-36">
          {project.features.map((f) => {
            const flip = visualIndex++ % 2 === 1;
            return <FeatureBlock key={f.id} feature={f} flip={flip} domain={project.domain} />;
          })}
        </div>
      </div>
    </section>
  );
}

function Architecture({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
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
            <dl className="divide-y divide-white/8 border-y border-white/8">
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

function Phones({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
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
              }`}
            >
              <PhoneFrame shot={shot} sizes="(min-width: 1024px) 270px, 62vw" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function NextProject({ project }: { project: ClientProject }) {
  const copy = clientWorkCopy;
  const i = clientProjects.findIndex((p) => p.slug === project.slug);
  const next = clientProjects[(i + 1) % clientProjects.length];
  return (
    <section className="px-6 pb-24 pt-32 sm:px-12 lg:px-24 lg:pt-44">
      <div className="mx-auto max-w-6xl border-t border-white/8 pt-12">
        <Link href={`/work/${next.slug}`} className="group block">
          <p className={LABEL}>{copy.nextProject}</p>
          <p className="mt-4 text-[clamp(2rem,5vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.03em] transition-colors duration-500 group-hover:text-(--accent)">
            {next.client} <span aria-hidden>→</span>
          </p>
          <p className="mt-3 max-w-xl text-(--muted)">{next.summary}</p>
        </Link>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-[13px] text-(--muted)">
          <BackLink className="transition-colors duration-300 hover:text-(--fg)">
            <span aria-hidden>← </span>
            {copy.backToWork}
          </BackLink>
          <span className="font-mono text-[12px] text-(--faint)">
            {site.name} · {site.role}
          </span>
        </div>
      </div>
    </section>
  );
}

/** Case study for a live client site: meta → context → what was built →
 *  architecture → phones → next project. Variant A art direction. */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getClientProject(slug);
  if (!project) notFound();

  return (
    <>
      <AmbientLight />
      <Header project={project} />
      <main>
        <Hero project={project} />
        <Stats project={project} />
        <Context project={project} />
        <Features project={project} />
        <Architecture project={project} />
        <Phones project={project} />
        <NextProject project={project} />
      </main>
    </>
  );
}
