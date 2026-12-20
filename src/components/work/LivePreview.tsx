"use client";

import { useRef, useState } from "react";
import { getImageProps } from "next/image";
import type { ClientProject } from "@/content/client-work";
import { GlassButton } from "@/components/primitives/glass-press";
import { BrowserFrame } from "@/components/work/Frames";

// The real site is rendered at a desktop width and scaled to fit, so the
// preview shows the desktop layout rather than a squeezed tablet one.
const VIRTUAL_W = 1440;
const VIRTUAL_H = 900;
// Matches Tailwind's `sm`: below it the frame shows the phone layout at
// the site's own width (the aspect switch is CSS, so there is no layout
// shift after hydration).
const SM = 640;

/**
 * Poster first, the live site only on request: the poster is the page's
 * LCP image; the iframe (a whole second website — JS, fonts, analytics)
 * mounts on click, so it never weighs on load or on the client's numbers.
 */
export type LivePreviewLabels = {
  open: string;
  hint: string;
  close: string;
  frameTitle: string;
};

export default function LivePreview({
  project,
  labels: copy,
}: {
  project: ClientProject;
  /** Already localized by the (server) case study page. */
  labels: LivePreviewLabels;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<null | { native: boolean; scale: number }>(null);

  const open = () => {
    const w = boxRef.current?.clientWidth ?? VIRTUAL_W;
    setLive({ native: window.innerWidth < SM, scale: w / VIRTUAL_W });
  };

  // Art-directed poster: phone capture under `sm`, desktop capture above.
  const { desktop, mobile } = project.cover;
  const {
    props: { srcSet: desktopSet, sizes: desktopSizes },
  } = getImageProps({
    src: desktop.src,
    width: desktop.width,
    height: desktop.height,
    alt: desktop.alt,
    sizes: "(min-width: 1280px) 1150px, 100vw",
  });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({
    src: mobile.src,
    width: mobile.width,
    height: mobile.height,
    alt: desktop.alt,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <BrowserFrame address={project.domain}>
      <div
        ref={boxRef}
        className="relative aspect-[393/640] overflow-hidden bg-[#f2f3f5] sm:aspect-[1440/900]"
      >
        {!live && (
          <>
            <picture>
              <source media={`(min-width: ${SM}px)`} srcSet={desktopSet} sizes={desktopSizes} />
              <source srcSet={mobileSet} />
              <img {...img} alt={img.alt} className="absolute inset-0 h-full w-full object-cover object-top" />
            </picture>
            <div className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-black/45 to-transparent p-6 sm:items-center sm:bg-black/10 sm:bg-none">
              <GlassButton onShot onClick={open} className="px-6 py-3 text-sm font-medium">
                {copy.open}
                <span className="sr-only"> — {copy.hint}</span>
              </GlassButton>
            </div>
          </>
        )}
        {live && (
          <>
            <iframe
              src={project.url}
              title={copy.frameTitle}
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute left-0 top-0 border-0 bg-white"
              style={
                live.native
                  ? { width: "100%", height: "100%" }
                  : {
                      width: VIRTUAL_W,
                      height: VIRTUAL_H,
                      transform: `scale(${live.scale})`,
                      transformOrigin: "0 0",
                    }
              }
            />
            {/* Top corner: the case-study panel overlaps the frame's bottom edge. */}
            <GlassButton
              onShot
              onClick={() => setLive(null)}
              className="absolute right-3 top-3 px-4 py-1.5 font-mono text-[11px]"
            >
              {copy.close}
            </GlassButton>
          </>
        )}
      </div>
    </BrowserFrame>
  );
}
