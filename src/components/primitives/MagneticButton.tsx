"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const SPRING = { stiffness: 260, damping: 22, mass: 1 };
/** Fraction of the pointer offset the element follows (spec §8.2). */
const PULL = 0.3;

/**
 * Hover and press of the glass button, after the Liquid Glass UI kit
 * (glass-layer.tsx + engine.ts, MIT), rebuilt on Motion springs. The kit
 * writes springs as omega (speed) and zeta (damping ratio); for a unit
 * mass that is stiffness = omega² and damping = 2·zeta·omega.
 */
const kit = (omega: number, zeta: number) =>
  ({ type: "spring", stiffness: omega * omega, damping: 2 * zeta * omega, mass: 1 }) as const;

const KIT = {
  press: kit(16, 0.6),
  // Width and height on different springs: they bounce out of phase, so
  // the glass wobbles like a drop.
  hoverX: kit(17, 0.42),
  hoverY: kit(12, 0.34),
  glowRise: kit(60, 1),
  glowFade: kit(5.5, 1),
  glowSpread: kit(5, 1),
  lightRise: kit((2 * Math.PI) / 0.24, 0.8),
  lightFade: kit((2 * Math.PI) / 0.42, 1),
} as const;

const HOVER_SCALE = 1.04;
const PRESS_SCALE = 1.08;
/** The glass grows this × its height on each side beyond the label. */
const HOVER_GROW = 0.08;
/** No swell ever takes more than this off the button's sides. */
const MAX_GROW_PX = 6;
/** The light of a press: first reach and the further spread as it fades, × height. */
const GLOW_REACH = 1.65;
const GLOW_SPREAD = 3;
const GLOW_HOLD_MS = 200;
const GLOW_STACK = 3;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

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
        reduced={!!reduced}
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
  reduced,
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
  reduced: boolean;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMagnet: (e: PointerEvent) => void;
  onRelease: () => void;
  children: ReactNode;
}) {
  const size = useRef({ w: 180, h: 48 });
  const state = useRef({ hovered: false, down: false, downAt: 0 });
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scale = useMotionValue(1); // the whole button
  const press = useMotionValue(0); // 0..1, the glass's own press swell
  const growX = useMotionValue(0); // 0..1, hover growth past the label
  const growY = useMotionValue(0);
  const glow = useMotionValue(0); // light let in by a press (stacks)
  const spread = useMotionValue(0);
  const light = useMotionValue(0); // soft white where the press is held
  const lx = useMotionValue(50);
  const ly = useMotionValue(50);

  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    const measure = () => {
      size.current = { w: el.offsetWidth || 180, h: el.offsetHeight || 48 };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, [anchor]);

  const maxScale = () => 1 + (2 * MAX_GROW_PX) / Math.max(size.current.w, 1);

  // The glass inside the (already scaled) button: the press swell plus the
  // hover growth, divided by the button's own scale. As in the kit, the
  // growth is measured on the height, on both axes.
  const bodyX = useTransform(() => {
    const { w, h } = size.current;
    const k = lerp(1, Math.min(PRESS_SCALE, maxScale()), press.get());
    return (w * k + 2 * HOVER_GROW * h * growX.get()) / (w * Math.max(0.5, scale.get()));
  });
  const bodyY = useTransform(() => {
    const { h } = size.current;
    const k = lerp(1, Math.min(PRESS_SCALE, maxScale()), press.get());
    return (h * k + 2 * HOVER_GROW * h * growY.get()) / (h * Math.max(0.5, scale.get()));
  });
  const lightRadius = useTransform(() =>
    Math.min(180, Math.max(36, 0.9 * Math.max(size.current.w, size.current.h))),
  );
  const flashRadius = useTransform(
    () => size.current.h * (GLOW_REACH + GLOW_SPREAD * Math.min(1, spread.get())),
  );
  const lxv = useMotionTemplate`${lx}%`;
  const lyv = useMotionTemplate`${ly}%`;

  const settleScale = () => {
    const { hovered, down } = state.current;
    const target = down
      ? Math.min(PRESS_SCALE, maxScale())
      : hovered
        ? Math.min(HOVER_SCALE, maxScale())
        : 1;
    animate(scale, target, KIT.press);
  };

  const setHover = (on: boolean) => {
    state.current.hovered = on;
    if (reduced) return;
    animate(growX, on ? 1 : 0, KIT.hoverX);
    animate(growY, on ? 1 : 0, KIT.hoverY);
    settleScale();
  };

  const lightUp = (px: number, py: number) => {
    lx.set(px);
    ly.set(py);
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    if (reduced) {
      light.set(1);
      return;
    }
    // A light still bright keeps spreading from where it is; presses that
    // land before it fades add up.
    if (glow.get() < 0.08) spread.set(0);
    animate(glow, Math.min(Math.max(glow.get(), 0) + 1, GLOW_STACK), KIT.glowRise);
    animate(spread, 1, KIT.glowSpread);
    animate(light, 1, KIT.lightRise);
  };

  const lightDown = () => {
    if (reduced) {
      light.set(0);
      return;
    }
    animate(light, 0, KIT.lightFade);
    const held = performance.now() - state.current.downAt;
    const fade = () => animate(glow, 0, KIT.glowFade);
    if (held >= GLOW_HOLD_MS) fade();
    else fadeTimer.current = setTimeout(fade, GLOW_HOLD_MS - held);
  };

  const pressStart = () => {
    state.current.down = true;
    state.current.downAt = performance.now();
    if (reduced) return;
    animate(press, 1, KIT.press);
    settleScale();
  };

  const pressEnd = () => {
    if (!state.current.down) return;
    state.current.down = false;
    lightDown();
    if (reduced) return;
    animate(press, 0, KIT.press);
    settleScale();
  };

  return (
    <motion.a
      ref={anchor}
      href={href}
      data-cursor={cursorLabel}
      className={`glass-button relative inline-flex select-none items-center gap-3 ${className ?? ""}`}
      style={{ x, y, scale, borderRadius: "var(--radius-capsule)" }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerMove={onMagnet}
      onPointerLeave={(e) => {
        onRelease();
        if (e.pointerType === "mouse") setHover(false);
        pressEnd();
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        const r = e.currentTarget.getBoundingClientRect();
        lightUp(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
        pressStart();
      }}
      onPointerUp={pressEnd}
      // A touch that turns into a scroll cancels the press.
      onPointerCancel={() => {
        pressEnd();
        setHover(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.repeat && !state.current.down) {
          lightUp(50, 50);
          pressStart();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === "Enter") pressEnd();
      }}
      onBlur={pressEnd}
    >
      <motion.span
        aria-hidden
        className="glass glass-button__body"
        style={
          {
            scaleX: bodyX,
            scaleY: bodyY,
            "--lx": lxv,
            "--ly": lyv,
            "--lr": lightRadius,
            "--fr": flashRadius,
            "--light": light,
            "--flash": glow,
          } as unknown as CSSProperties
        }
      >
        <span className="glass-button__light" />
        <span className="glass-button__flash" />
      </motion.span>
      <span className="relative inline-flex items-center gap-[inherit]">{children}</span>
    </motion.a>
  );
}
