"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Under prefers-reduced-motion, Motion skips transform and layout
 * animations (they jump to their end) and keeps opacity. Components can
 * then render one `initial` state on the server and the client alike:
 * branching `initial` on useReducedMotion() differs between the two
 * (the server can't know the preference) and breaks hydration.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
