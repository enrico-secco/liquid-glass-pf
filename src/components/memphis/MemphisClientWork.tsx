import { getClientWork } from "@/content/client-work";
import type { Locale } from "@/content/i18n";
import Reveal from "@/components/primitives/Reveal";
import GlassSurface from "@/components/primitives/GlassSurface";
import ShowcaseVisual from "@/components/work/ShowcaseVisual";
import { ClientWorkHeading, ClientProjectMeta } from "@/components/sections/ClientWork";
import { Circle, Ring, ZigZag, Dots, Semi } from "@/components/memphis/MemphisShape";

/**
 * Variant B — the same client work inside the Memphis world: ink-outlined
 * frames with a hard offset block of color, geometry peeking from behind,
 * and the metadata on a glass panel that overlaps the frame.
 */
export default function MemphisClientWork({ lang }: { lang: Locale }) {
  const { projects } = getClientWork(lang);
  return (
    <section id="client-work" className="relative px-6 py-32 sm:px-12 lg:px-24 lg:py-44">
      <div className="mx-auto max-w-6xl">
        <ClientWorkHeading lang={lang} />
        <div className="mt-16 space-y-28 lg:space-y-36">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={project.slug}>
                <article className="relative grid items-center gap-10 lg:grid-cols-12">
                  {/* Geometry behind the frame — each project its own family */}
                  {flip ? (
                    <>
                      <Semi size={190} color="var(--m-teal)" className="m-bob absolute -top-12 right-[8%] rotate-[-14deg]" />
                      <Dots size={140} color="rgba(27,29,46,0.28)" className="absolute -bottom-6 left-[46%]" />
                    </>
                  ) : (
                    <>
                      <Circle size={180} color="var(--m-pink)" className="m-bob absolute -left-10 -top-12" />
                      <Ring size={120} thickness={14} color="var(--m-blue)" className="m-drift absolute -bottom-10 left-[52%]" />
                      <ZigZag width={130} color="var(--accent)" className="absolute -top-6 left-[40%]" />
                    </>
                  )}
                  <div className={`relative lg:col-span-8 lg:row-start-1 ${flip ? "lg:col-start-5" : "lg:col-start-1"}`}>
                    <ShowcaseVisual
                      project={project}
                      phoneSide={flip ? "right" : "left"}
                      frameShadow={flip ? "var(--m-blue)" : "var(--m-yellow)"}
                      variant="memphis"
                      lang={lang}
                    />
                  </div>
                  <div
                    className={`relative lg:col-span-5 lg:row-start-1 ${
                      flip ? "lg:col-start-1 lg:-mr-24" : "lg:col-start-8 lg:-ml-16 lg:-mt-28"
                    } z-10`}
                  >
                    <GlassSurface className="glass-dense p-7 sm:p-8" style={{ borderRadius: "var(--radius-card)" }}>
                      <ClientProjectMeta project={project} variant="memphis" lang={lang} />
                    </GlassSurface>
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
