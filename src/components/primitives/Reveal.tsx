"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { animate, useInView } from "motion/react";

export const EASE = [0.32, 0.72, 0, 1] as const;

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

const GLASS = ".glass";
const OFFSET = 60;
const BLUR = "blur(6px)";

/** The state the server renders: hidden, offset and blurred, so nothing
 *  flashes before hydration. The server can't know the motion preference. */
const HIDDEN: CSSProperties = {
  opacity: 0,
  transform: `translateY(${OFFSET}px)`,
  filter: BLUR,
};

type Parts = { fade: HTMLElement[]; glass: HTMLElement[] };

/**
 * Splits a block around its glass. `fade` gets the opacity + blur; each
 * glass element fades its own opacity, which leaves its backdrop alone.
 * Glass that is hidden at rest (a hover-only chip) is left as it is.
 */
function split(root: HTMLElement, parts: Parts = { fade: [], glass: [] }) {
  for (const child of Array.from(root.children) as HTMLElement[]) {
    if (child.matches(GLASS)) {
      if (getComputedStyle(child).opacity !== "0") parts.glass.push(child);
    } else if (child.querySelector(GLASS)) split(child, parts);
    else parts.fade.push(child);
  }
  return parts;
}

/**
 * Viewport entry reveal (spec §8.3): translateY + fade + blur, once.
 * Wraps content without affecting layout, so reveals never cause CLS.
 * Under prefers-reduced-motion it degrades to a short fade.
 *
 * Blocks that hold glass are never faded or blurred as a whole: opacity
 * or filter on an ancestor makes it the glass's Backdrop Root, so for the
 * length of the reveal its backdrop-filter sees only the block and not the
 * page behind it. Fixed scenery behind the glass then shows through sharp
 * and snaps to blurred when the reveal ends. There the wrapper only moves
 * (a transform is not a Backdrop Root) and the fade goes to the parts.
 */
export default function Reveal({ children, className, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const parts = useRef<Parts | null>(null);
  const reduced = useRef(false);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  // Before the first paint after hydration: pick the mode and move the
  // hidden state from the wrapper to the parts if the block holds glass.
  useLayoutEffect(() => {
    const el = ref.current;
    // Idempotent: Strict Mode runs this twice, and a second split would
    // read the glass as hidden (opacity 0 is ours) and skip it.
    if (!el || parts.current) return;
    reduced.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced.current) {
      el.style.transform = "none";
      el.style.filter = "none";
    }
    if (!el.querySelector(GLASS)) return;
    const p = split(el);
    parts.current = p;
    for (const node of [...p.fade, ...p.glass]) {
      node.style.transition = "none";
      node.style.opacity = "0";
    }
    if (!reduced.current) for (const node of p.fade) node.style.filter = BLUR;
    el.style.opacity = "1";
    el.style.filter = "none";
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    const opts = {
      duration: reduced.current ? 0.2 : 0.9,
      delay,
      ease: [...EASE] as [number, number, number, number],
    };
    const settle = (nodes: HTMLElement[]) => {
      for (const node of nodes) {
        node.style.opacity = "";
        node.style.filter = "";
        node.style.transition = "";
      }
    };
    const p = parts.current;
    if (!p) {
      const a = animate(
        el,
        reduced.current
          ? { opacity: 1 }
          : { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
        opts,
      );
      // Drop the resting transform and blur(0px): a filtered layer kept
      // around glass can render blurry in Chromium on macOS.
      // Motion commits the end keyframe after the promise settles, so the
      // reset waits a frame.
      a.then(() =>
        requestAnimationFrame(() => {
          el.style.transform = "none";
          el.style.filter = "none";
        }),
      );
      return () => a.stop();
    }
    const runs = [
      ...(reduced.current
        ? []
        : [animate(el, { transform: "translateY(0px)" }, opts)]),
      ...(p.fade.length
        ? [
            animate(
              p.fade,
              reduced.current
                ? { opacity: 1 }
                : { opacity: 1, filter: "blur(0px)" },
              opts,
            ),
          ]
        : []),
      ...(p.glass.length ? [animate(p.glass, { opacity: 1 }, opts)] : []),
    ];
    Promise.all(runs).then(() =>
      requestAnimationFrame(() => {
        el.style.transform = "none";
        settle([...p.fade, ...p.glass]);
      }),
    );
    return () => runs.forEach((r) => r.stop());
  }, [inView, delay]);

  return (
    <div ref={ref} className={className} style={HIDDEN}>
      {children}
    </div>
  );
}
