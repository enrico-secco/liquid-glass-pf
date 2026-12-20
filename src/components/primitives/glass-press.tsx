"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";

/*
 * The hover and press of the Liquid Glass UI kit (glass-layer.tsx and
 * engine.ts, MIT), rebuilt on Motion springs. No loop of its own: Motion
 * runs the springs and stops when they settle.
 *
 * The kit writes springs as omega (speed) and zeta (damping ratio); for a
 * unit mass that is stiffness = omega² and damping = 2·zeta·omega.
 */
const kit = (omega: number, zeta: number) =>
  ({ type: "spring", stiffness: omega * omega, damping: 2 * zeta * omega, mass: 1 }) as const;

export const KIT_SPRING = {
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
  /** A lens sliding to the newly selected option. */
  slide: kit(14, 0.75),
} as const;

const HOVER_SCALE = 1.04;
const PRESS_SCALE = 1.08;
/** The glass grows this × its height on each side beyond the label. */
const HOVER_GROW = 0.08;
/** No swell ever takes more than this off a button's sides. */
const MAX_GROW_PX = 6;
/** The light of a press: first reach and the further spread as it fades, × height. */
const GLOW_REACH = 1.65;
const GLOW_SPREAD = 3;
const GLOW_HOLD_MS = 200;
const GLOW_STACK = 3;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function useSize(el: RefObject<HTMLElement | null>, fallback: { w: number; h: number }) {
  const size = useRef(fallback);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const measure = () => {
      size.current = { w: node.offsetWidth || fallback.w, h: node.offsetHeight || fallback.h };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    return () => ro.disconnect();
    // The fallback is a constant per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el]);
  return size;
}

/**
 * The light of a press. A button takes the glow: light let in where the
 * press landed, up fast, held a moment, fading as it spreads; under it a
 * soft white patch stays while the press is held. A surface (a bar of
 * links) takes only the soft patch, as in the kit.
 */
function usePressLight(
  el: RefObject<HTMLElement | null>,
  kind: "button" | "surface",
  reduced: boolean,
) {
  const size = useSize(el, { w: 180, h: 44 });
  const downAt = useRef(0);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const glow = useMotionValue(0);
  const spread = useMotionValue(0);
  const light = useMotionValue(0);
  const lx = useMotionValue(50);
  const ly = useMotionValue(50);

  useEffect(
    () => () => {
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    },
    [],
  );

  const lightRadius = useTransform(() =>
    Math.min(180, Math.max(36, 0.9 * Math.max(size.current.w, size.current.h))),
  );
  const flashRadius = useTransform(
    () => size.current.h * (GLOW_REACH + GLOW_SPREAD * Math.min(1, spread.get())),
  );
  const lxv = useMotionTemplate`${lx}%`;
  const lyv = useMotionTemplate`${ly}%`;

  const up = (px: number, py: number) => {
    lx.set(px);
    ly.set(py);
    downAt.current = performance.now();
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    if (reduced) {
      light.set(1);
      return;
    }
    animate(light, 1, KIT_SPRING.lightRise);
    if (kind === "surface") return;
    // A light still bright keeps spreading from where it is; presses that
    // land before it fades add up.
    if (glow.get() < 0.08) spread.set(0);
    animate(glow, Math.min(Math.max(glow.get(), 0) + 1, GLOW_STACK), KIT_SPRING.glowRise);
    animate(spread, 1, KIT_SPRING.glowSpread);
  };

  const down = () => {
    if (reduced) {
      light.set(0);
      return;
    }
    animate(light, 0, KIT_SPRING.lightFade);
    if (kind === "surface") return;
    const held = performance.now() - downAt.current;
    const fade = () => animate(glow, 0, KIT_SPRING.glowFade);
    if (held >= GLOW_HOLD_MS) fade();
    else fadeTimer.current = setTimeout(fade, GLOW_HOLD_MS - held);
  };

  const vars = {
    "--lx": lxv,
    "--ly": lyv,
    "--lr": lightRadius,
    "--fr": flashRadius,
    "--light": light,
    "--flash": glow,
  } as unknown as CSSProperties;

  return { up, down, vars };
}

/** The two light layers, inside a glass element, under its content. */
function PressLight() {
  return (
    <>
      <span aria-hidden className="glass-press__light" />
      <span aria-hidden className="glass-press__flash" />
    </>
  );
}

const pointAt = (e: PointerEvent<HTMLElement> | globalThis.PointerEvent, el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100] as const;
};

/**
 * Press light for a glass surface that holds several links (the nav bars,
 * the variant switch). Drop it inside the `.glass` element: it listens on
 * that element, so server components can use it too.
 */
export function GlassPressLayer() {
  const ref = useRef<HTMLSpanElement>(null);
  const host = useRef<HTMLElement | null>(null);
  const reduced = !!useReducedMotion();
  const { up, down, vars } = usePressLight(host, "surface", reduced);
  const handlers = useRef({ up, down });
  // Latest handlers for the native listeners (reduced motion can change).
  useEffect(() => {
    handlers.current = { up, down };
  });

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    host.current = el;
    let held = false;
    const onDown = (e: globalThis.PointerEvent) => {
      if (e.button !== 0) return;
      held = true;
      const [px, py] = pointAt(e, el);
      handlers.current.up(px, py);
    };
    const onUp = () => {
      if (!held) return;
      held = false;
      handlers.current.down();
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onUp);
    };
  }, []);

  return (
    <motion.span ref={ref} aria-hidden className="glass-press" style={vars}>
      <PressLight />
    </motion.span>
  );
}

/**
 * The kit's button: hover swells it and the glass grows past the label,
 * wobbling as it settles; a press swells it further and lets light in where
 * it landed. Returns the button's scale, the glass layer's style and the
 * handlers; render the glass with `GlassBody`.
 */
export function useGlassButton(el: RefObject<HTMLElement | null>) {
  const reduced = !!useReducedMotion();
  const size = useSize(el, { w: 180, h: 44 });
  const state = useRef({ hovered: false, down: false });
  const light = usePressLight(el, "button", reduced);

  const scale = useMotionValue(1); // the whole button
  const press = useMotionValue(0); // 0..1, the glass's own press swell
  const growX = useMotionValue(0); // 0..1, hover growth past the label
  const growY = useMotionValue(0);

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

  const settle = () => {
    const { hovered, down } = state.current;
    const target = down
      ? Math.min(PRESS_SCALE, maxScale())
      : hovered
        ? Math.min(HOVER_SCALE, maxScale())
        : 1;
    animate(scale, target, KIT_SPRING.press);
  };

  const setHover = (on: boolean) => {
    state.current.hovered = on;
    if (reduced) return;
    animate(growX, on ? 1 : 0, KIT_SPRING.hoverX);
    animate(growY, on ? 1 : 0, KIT_SPRING.hoverY);
    settle();
  };

  const pressStart = (px: number, py: number) => {
    state.current.down = true;
    light.up(px, py);
    if (reduced) return;
    animate(press, 1, KIT_SPRING.press);
    settle();
  };

  const pressEnd = () => {
    if (!state.current.down) return;
    state.current.down = false;
    light.down();
    if (reduced) return;
    animate(press, 0, KIT_SPRING.press);
    settle();
  };

  const handlers = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") setHover(true);
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") setHover(false);
      pressEnd();
    },
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      const [px, py] = pointAt(e, e.currentTarget);
      pressStart(px, py);
    },
    onPointerUp: pressEnd,
    // A touch that turns into a scroll cancels the press.
    onPointerCancel: () => {
      pressEnd();
      setHover(false);
    },
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      const key = e.key === "Enter" || (e.key === " " && e.currentTarget.tagName === "BUTTON");
      if (key && !e.repeat && !state.current.down) pressStart(50, 50);
    },
    onKeyUp: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") pressEnd();
    },
    onBlur: pressEnd,
  };

  return {
    scale,
    body: { scaleX: bodyX, scaleY: bodyY, vars: light.vars },
    handlers,
  };
}

/** The glass layer of a kit button, behind its label. */
export function GlassBody({
  body,
  className,
}: {
  body: { scaleX: MotionValue<number>; scaleY: MotionValue<number>; vars: CSSProperties };
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden
      className={`glass glass-button__body ${className ?? ""}`}
      style={{ scaleX: body.scaleX, scaleY: body.scaleY, ...body.vars }}
    >
      <PressLight />
    </motion.span>
  );
}

/** A plain glass button with the kit's hover and press. */
export function GlassButton({
  children,
  className,
  onShot = false,
  onClick,
}: {
  children: ReactNode;
  /** Size, padding, type and position of the button. */
  className?: string;
  /** Over a screenshot: the denser `.on-shot` glass and its label colour. */
  onShot?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const { scale, body, handlers } = useGlassButton(ref);
  // The glass layer is absolute: the button must be positioned.
  const placed = /\b(absolute|fixed|sticky)\b/.test(className ?? "");
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      {...handlers}
      style={{ scale }}
      className={`glass-button ${onShot ? "glass-button--on-shot" : ""} ${placed ? "" : "relative"} inline-flex cursor-pointer select-none items-center justify-center rounded-full ${className ?? ""}`}
    >
      <GlassBody body={body} className={onShot ? "on-shot" : undefined} />
      <span className="relative inline-flex items-center gap-[inherit]">{children}</span>
    </motion.button>
  );
}

const MotionLink = motion.create(Link);

/**
 * A chip that acts (Read case study, contact links, a case study's
 * outbound link): the kit's hover and press on a chip instead of glass. Its fill is the layer that swells and wobbles,
 * and the press lets light in, as on the glass buttons.
 */
export function PressChip({
  children,
  className,
  href,
  plain,
  newTab,
  onClick,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  /** A link when given, a button otherwise. */
  href?: string;
  /** A plain <a> instead of next/link: files and other sites. */
  plain?: boolean;
  /** Opens in a new tab (implies plain). */
  newTab?: boolean;
  onClick?: () => void;
  "aria-expanded"?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scale, body, handlers } = useGlassButton(ref);
  const shared = {
    ...rest,
    ...handlers,
    style: { scale },
    className: `chip chip-press glass-button cursor-pointer select-none ${className ?? ""}`,
  };
  const inner = (
    <>
      <motion.span
        aria-hidden
        className="chip-press__body"
        style={{ scaleX: body.scaleX, scaleY: body.scaleY, ...body.vars }}
      >
        <PressLight />
      </motion.span>
      <span className="relative inline-flex items-center gap-[inherit]">{children}</span>
    </>
  );
  if (href && (plain || newTab)) {
    return (
      <motion.a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
        {...shared}
      >
        {inner}
      </motion.a>
    );
  }
  return href ? (
    <MotionLink ref={ref as RefObject<HTMLAnchorElement>} href={href} {...shared}>
      {inner}
    </MotionLink>
  ) : (
    <motion.button ref={ref as RefObject<HTMLButtonElement>} type="button" onClick={onClick} {...shared}>
      {inner}
    </motion.button>
  );
}
