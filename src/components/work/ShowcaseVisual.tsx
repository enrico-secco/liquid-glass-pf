import Link from "next/link";
import type { CSSProperties } from "react";
import { caseStudyHref, getClientWork, type ClientProject } from "@/content/client-work";
import type { Locale } from "@/content/i18n";
import { BrowserFrame, PhoneFrame, ScrollShot } from "@/components/work/Frames";

/**
 * Home card visual: the live site in a browser frame (its full page glides
 * by on hover/focus) with the phone version overlapping a corner. The case
 * study control is glass over the real imagery, shown on hover/focus, so
 * the material bends actual product pixels.
 * Shared by both variants; `.memphis` restyles the frames.
 */
export default function ShowcaseVisual({
  project,
  phoneSide = "right",
  frameShadow,
  variant,
  lang,
}: {
  project: ClientProject;
  phoneSide?: "left" | "right";
  /** Memphis only: color of the frame's offset block. */
  frameShadow?: string;
  variant?: "memphis";
  lang: Locale;
}) {
  const { copy } = getClientWork(lang);
  return (
    <Link
      href={caseStudyHref(project.slug, variant, lang)}
      aria-label={`${copy.readCaseStudy}: ${project.title}`}
      data-cursor={`${copy.readCaseStudy} →`}
      className="scroll-trigger group relative block rounded-[18px] pb-10 sm:pb-12"
    >
      <div className="shot-scale">
        <BrowserFrame
          address={project.domain}
          style={frameShadow ? ({ "--frame-shadow": frameShadow } as CSSProperties) : undefined}
        >
          <ScrollShot
            shot={project.cover.full}
            ratio="16 / 10"
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 62vw, 100vw"
          />
        </BrowserFrame>
      </div>

      {/* Phone overlapping the corner, offset below the browser */}
      <div
        className={`absolute bottom-0 w-[24%] min-w-[92px] max-w-[190px] ${
          phoneSide === "right" ? "-right-2 sm:-right-6 lg:-right-10" : "-left-2 sm:-left-6 lg:-left-10"
        }`}
      >
        <PhoneFrame shot={project.cover.mobile} sizes="190px" />
      </div>

      {/* Glass over the product: the case-study control materializes
          mid-frame on hover / focus */}
      <span
        aria-hidden
        className="glass on-shot glass-drop absolute left-1/2 top-[calc(50%-1.25rem)] -translate-x-1/2 -translate-y-1/2 scale-95 whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
        style={{ transitionTimingFunction: "var(--ease)" }}
      >
        {copy.readCaseStudy} <span className="text-(--accent)">→</span>
      </span>
    </Link>
  );
}
