"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "motion/react";
import { GlassBody, useGlassButton } from "@/components/primitives/glass-press";

const SPRING = { stiffness: 260, damping: 22, mass: 1 };
/** Fraction of the pointer offset the element follows (spec §8.2). */
const PULL = 0.3;

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  glass?: boolean;
  cursorLabel?: string;
};

/**
 * Magnetic interactive element: within its hover area the element is
 * gently attracted toward the pointer and returns on a spring. Springs
 * only run during interaction — no persistent loops.
 *
 * With `glass`, the glass is its own layer behind the label and moves like
 * the kit's: hover swells the button and the glass grows past the label,
 * wobbling as it settles; a press swells it further and lets light in where
 * it landed (up fast, holds a moment, fades as it spreads). Under reduced
 * motion only the light remains.
 */
export default function MagneticButton({
  href,
  children,
  className,
  glass = false,
  cursorLabel,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const onPointerMove = (e: PointerEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * PULL);
    y.set((e.clientY - (rect.top + rect.height / 2)) * PULL);
  };

  const release = () => {
    x.set(0);
    y.set(0);
  };

  if (glass) {
    return (
      <GlassMagnetic
        anchor={ref}
        href={href}
        cursorLabel={cursorLabel}
        className={className}
        x={x}
        y={y}
        onMagnet={onPointerMove}
        onRelease={release}
      >
        {children}
      </GlassMagnetic>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      data-cursor={cursorLabel}
      className={`inline-flex items-center gap-3 ${className ?? ""}`}
      style={{ x, y, borderRadius: "var(--radius-capsule)" }}
      onPointerMove={onPointerMove}
      onPointerLeave={release}
      whileHover={reduced ? undefined : { scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", ...SPRING }}
    >
      {children}
    </motion.a>
  );
}

function GlassMagnetic({
  anchor,
  href,
  cursorLabel,
  className,
  x,
  y,
  onMagnet,
  onRelease,
  children,
}: {
  anchor: React.RefObject<HTMLAnchorElement | null>;
  href: string;
  cursorLabel?: string;
  className?: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMagnet: (e: PointerEvent) => void;
  onRelease: () => void;
  children: ReactNode;
}) {
  const { scale, body, handlers } = useGlassButton(anchor);
  return (
    <motion.a
      ref={anchor}
      href={href}
      data-cursor={cursorLabel}
      className={`glass-button relative inline-flex select-none items-center gap-3 ${className ?? ""}`}
      style={{ x, y, scale, borderRadius: "var(--radius-capsule)" }}
      {...handlers}
      onPointerMove={onMagnet}
      onPointerLeave={(e) => {
        onRelease();
        handlers.onPointerLeave(e);
      }}
    >
      <GlassBody body={body} />
      <span className="relative inline-flex items-center gap-[inherit]">{children}</span>
    </motion.a>
  );
}
