"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import GlassSurface from "@/components/primitives/GlassSurface";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

/**
 * /lab — the portfolio's own material (backdrop-filter + SVG displacement,
 * GlassSurface / .glass) next to the Liquid Glass UI kit (WebGL2, a Canvas2D
 * picture of the DOM behind each surface). Every scene draws the SAME
 * backdrop under both columns, so the only variable is the material.
 * Findings: docs/lab-liquid-glass.md.
 */

type Motion = "still" | "moving";

/* ------------------------------------------------------------------ */
/* Backdrops                                                           */
/* ------------------------------------------------------------------ */

/** The dark editorial room, built like AmbientLight: radial lights, plus
 *  the two things the kit's DOM picture does not reproduce — a CSS
 *  `filter: blur()` and a rotated element. A crisp ring and hairline grid
 *  make bending at the rim visible. */
function DarkRoom() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#050506]">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="absolute -left-[10%] -top-[20%] h-[70%] w-[60%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(227,178,113,0.35), transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-[25%] -right-[10%] h-[80%] w-[65%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(84,112,214,0.38), transparent 70%)",
        }}
      />
      {/* filter: blur() — as in AmbientLight's cobalt disc */}
      <div
        className="absolute left-[52%] top-[8%] h-40 w-40 rounded-full bg-[#5470d6]"
        style={{ filter: "blur(28px)" }}
      />
      {/* rotate() — as in AmbientLight's warm slab */}
      <div className="absolute left-[18%] top-[30%] h-64 w-12 rotate-[24deg] rounded-full bg-[#ce7c60]/70" />
      {/* crisp ring crossing where the card's rim sits */}
      <div className="absolute left-[8%] top-[46%] h-44 w-44 rounded-full border-[10px] border-[#e3b271]" />
    </div>
  );
}

/** Neo-Memphis: hard-edged geometry on cream, the world of /memphis. */
function MemphisWorld() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#f2efe6]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(27,29,46,0.22) 1.6px, transparent 1.8px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute -left-10 top-10 h-48 w-48 rounded-full bg-[#ff5d4d]" />
      <div className="absolute right-[12%] top-[6%] h-36 w-36 bg-[#2b5cff]" />
      <div
        className="absolute left-0 right-0 top-[52%] h-14"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #ffc531 0 24px, transparent 24px 40px)",
        }}
      />
      <div className="absolute bottom-[8%] right-[20%] h-28 w-28 rounded-full border-[12px] border-[#21b39b]" />
      {/* rotated square: another case the kit's picture leaves upright */}
      <div className="absolute bottom-[14%] left-[30%] h-20 w-20 rotate-45 bg-[#ff9ec2]" />
    </div>
  );
}

const HEADLINE =
  "Building interfaces where engineering, performance and product experience meet.";

/** Real content: a raster image (same origin) and large type sliding
 *  behind the glass. Tests whether the material bends the DOM itself,
 *  not only colour. */
function RealContent({ motion }: { motion: Motion }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#0b0b0e]">
      {/* eslint-disable-next-line @next/next/no-img-element -- the kit samples <img> elements; next/image would add nothing here */}
      <img
        src="/lab/backdrop.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div
        className={`lab-marquee absolute left-0 top-[34%] flex w-max whitespace-nowrap text-[64px] font-bold leading-none tracking-[-0.03em] text-[#1b1d2e] ${
          motion === "moving" ? "lab-marquee-run" : ""
        }`}
      >
        <span className="pr-16">{HEADLINE}</span>
        <span className="pr-16">{HEADLINE}</span>
      </div>
      <div
        className={`lab-marquee absolute left-0 top-[64%] flex w-max whitespace-nowrap font-mono text-[22px] text-white ${
          motion === "moving" ? "lab-marquee-run lab-marquee-reverse" : ""
        }`}
      >
        <span className="bg-[#2b5cff] px-3 py-1">React · TypeScript · Next.js · GraphQL · Playwright · </span>
        <span className="bg-[#ff5d4d] px-3 py-1">React · TypeScript · Next.js · GraphQL · Playwright · </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The two materials, with identical content                           */
/* ------------------------------------------------------------------ */

function CardBody() {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">
        01 · Frontend engineer
      </p>
      <h3 className="mt-3 text-2xl font-medium tracking-tight">
        Wiley ecommerce replatform
      </h3>
      <p className="mt-3 text-sm leading-relaxed opacity-75">
        Key storefront features behind a global publishing business — 90%
        lower operational costs.
      </p>
    </>
  );
}

function CurrentMaterial() {
  return (
    <div className="flex flex-col items-start gap-5">
      <GlassSurface
        className="w-full max-w-sm p-7"
        style={{ borderRadius: "var(--radius-card)" }}
      >
        <CardBody />
      </GlassSurface>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href="#lab"
          className="glass inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold"
        >
          View case study
        </a>
      </div>
    </div>
  );
}

function KitMaterial({ live }: { live: boolean }) {
  return (
    <div className="flex flex-col items-start gap-5">
      <GlassCard live={live} className="relative w-full max-w-sm p-7">
        <CardBody />
      </GlassCard>
      <div className="flex flex-wrap items-center gap-2">
        <GlassButton size="md">View case study</GlassButton>
        <GlassButton material="tinted" size="md" className="bg-[#e3b271] text-[#1b1d2e]">
          Tinted
        </GlassButton>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

function Cell({
  label,
  backdrop,
  children,
}: {
  label: string;
  backdrop: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative isolate min-h-[440px] overflow-hidden rounded-[28px] border border-white/10">
      {backdrop}
      <div className="relative flex h-full min-h-[440px] flex-col justify-between gap-8 p-6 sm:p-8">
        <span className="self-start rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}

function Scene({
  index,
  title,
  note,
  scope,
  backdrop,
  live,
}: {
  index: string;
  title: string;
  note: string;
  scope?: string;
  backdrop: () => ReactNode;
  live: boolean;
}) {
  return (
    <section className={`${scope ?? ""} rounded-[36px] p-4 sm:p-6`}>
      <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 px-2">
        <span className="font-mono text-[13px] text-(--accent)">{index}</span>
        <h2 className="text-xl font-medium tracking-tight">{title}</h2>
        <p className="w-full text-sm text-(--muted) sm:w-auto">{note}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Cell label="Current · backdrop-filter + SVG lens" backdrop={backdrop()}>
          <CurrentMaterial />
        </Cell>
        <Cell label="Kit · Liquid Glass UI (WebGL2)" backdrop={backdrop()}>
          <KitMaterial live={live} />
        </Cell>
      </div>
    </section>
  );
}

type Caps = {
  lens: boolean;
  webgl2: boolean;
  hosts: number;
  ready: number;
};

/** What this browser actually runs: the site's lens tier, WebGL2, and how
 *  many kit surfaces have drawn their first glass frame so far (the kit
 *  draws lazily, as surfaces come on screen). */
function useCapabilities(): Caps | null {
  const [caps, setCaps] = useState<Caps | null>(null);
  useEffect(() => {
    const read = () => {
      const canvas = document.createElement("canvas");
      setCaps({
        lens: document.documentElement.classList.contains("lens"),
        webgl2: !!canvas.getContext("webgl2"),
        hosts: document.querySelectorAll("[data-glass-host]").length,
        ready: document.querySelectorAll("[data-glass-ready]").length,
      });
    };
    read();
    // The kit draws a surface's first frame only once it is on screen, so
    // keep re-reading while the visitor scrolls through the scenes.
    const id = window.setInterval(read, 1000);
    return () => window.clearInterval(id);
  }, []);
  return caps;
}

export default function GlassLab() {
  // Moving by default, still under reduced motion, until the visitor picks.
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<Motion | null>(null);
  const motion: Motion = choice ?? (reduced ? "still" : "moving");
  const caps = useCapabilities();

  return (
    <main id="lab" className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 lg:py-24">
      <style>{`
        @keyframes lab-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .lab-marquee-run { animation: lab-marquee 28s linear infinite; }
        .lab-marquee-reverse { animation-direction: reverse; animation-duration: 22s; }
        @media (prefers-reduced-motion: reduce) { .lab-marquee-run { animation: none; } }
      `}</style>

      <header className="mb-14 flex flex-col gap-6 px-2 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-(--faint)">
            Lab · not indexed
          </p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.03em]">
            Glass vs glass
          </h1>
          <p className="mt-4 leading-relaxed text-(--muted)">
            This site’s own material on the left, the Liquid Glass UI kit on the
            right. Each pair stands on an identical backdrop.
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <GlassTabs<Motion>
            aria-label="Backdrop motion"
            value={motion}
            onValueChange={setChoice}
            options={[
              { value: "still", label: "Still" },
              { value: "moving", label: "Moving" },
            ]}
          />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-[12px] text-(--muted)">
            <dt>SVG lens tier</dt>
            <dd className="text-(--fg)">{caps ? (caps.lens ? "on" : "off (frosted)") : "…"}</dd>
            <dt>WebGL2</dt>
            <dd className="text-(--fg)">{caps ? (caps.webgl2 ? "yes" : "no") : "…"}</dd>
            <dt>Kit surfaces drawn</dt>
            <dd className="text-(--fg)">{caps ? `${caps.ready} / ${caps.hosts}` : "…"}</dd>
          </dl>
        </div>
      </header>

      <div className="space-y-10">
        <Scene
          index="A"
          title="Dark editorial room"
          note="Radial lights, a blur() disc, a rotated slab, a crisp ring."
          backdrop={() => <DarkRoom />}
          live={false}
        />
        <Scene
          index="B"
          title="Neo-Memphis"
          note="Hard geometry on cream, inside the .memphis token scope."
          scope="memphis"
          backdrop={() => <MemphisWorld />}
          live={false}
        />
        <Scene
          index="C"
          title="Real content, moving"
          note="A raster image and live type sliding behind the glass."
          backdrop={() => <RealContent motion={motion} />}
          live={motion === "moving"}
        />
      </div>

      <footer className="mt-16 px-2 text-sm text-(--muted)">
        <Link href="/" className="underline underline-offset-4 hover:text-(--fg)">
          ← Back to the portfolio
        </Link>
        <span className="mx-3 text-(--faint)">·</span>
        Findings in <code className="font-mono text-[12px]">docs/lab-liquid-glass.md</code>
      </footer>
    </main>
  );
}
