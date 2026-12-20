"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  getContent,
  localeMeta,
  localizedPath,
  type Locale,
} from "@/content/i18n";
import { EASE } from "@/components/primitives/Reveal";
import { GlassPressLayer, KIT_SPRING } from "@/components/primitives/glass-press";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 26, mass: 1 };

/**
 * Floating Liquid Glass capsule (spec §8.1). Detached from the viewport
 * edges; adapts almost imperceptibly on scroll (denser glass, stronger
 * shadow, slight shrink). The active-link indicator is a glass droplet
 * that slides between items on a spring via a shared layoutId.
 * The trailing EN/PT link leads to the same variant in the other language.
 */
export default function GlassNav({
  lang,
  variant,
}: {
  lang: Locale;
  variant: "glass" | "memphis";
}) {
  const { site, ui } = getContent(lang);
  const other: Locale = lang === "en" ? "pt" : "en";
  const otherHref = localizedPath(other, variant === "glass" ? "/" : "/memphis");
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section currently owns the center band of the viewport.
  useEffect(() => {
    const ids = site.nav.map((n) => n.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [site.nav]);

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-40 flex justify-center px-4"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [...EASE] }}
    >
      <motion.nav
        className="glass flex items-center gap-0.5 rounded-full py-1.5 pl-3.5 pr-1.5 min-[380px]:pl-4 sm:gap-1 sm:pl-5"
        animate={{ scale: scrolled ? 0.96 : 1 }}
        transition={SPRING}
        style={{
          // Scroll adaptation: denser material, stronger separation.
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.09)"
            : "var(--glass-bg)",
          boxShadow: scrolled
            ? "inset 0 1px 0 var(--glass-highlight), 0 12px 40px rgba(0,0,0,0.5)"
            : "inset 0 1px 0 var(--glass-highlight), var(--glass-shadow)",
          transition:
            "background-color 600ms var(--ease), box-shadow 600ms var(--ease)",
        }}
      >
        <GlassPressLayer />
        <a
          href="#top"
          className="mr-2 text-sm font-medium tracking-tight sm:mr-4"
          aria-label={site.name}
        >
          {site.name.split(" ").map((w) => w[0]).join("")}
          <span className="text-(--accent)">.</span>
        </a>

        <ul className="flex items-center">
          {site.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <li
                key={item.href}
                className={`relative ${item.hideOnMobile ? "max-sm:hidden" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-droplet"
                    className="absolute inset-0 rounded-full bg-white/10"
                    style={{
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.18)",
                    }}
                    // The kit's sliding lens: quick, with one small overshoot.
                    transition={KIT_SPRING.slide}
                  />
                )}
                <a
                  href={item.href}
                  className={`relative block rounded-full px-[7px] py-2 text-[12px] min-[380px]:px-2 transition-colors duration-300 sm:px-4 sm:text-[13px] ${
                    isActive ? "text-(--fg)" : "text-(--muted) hover:text-(--fg)"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <span aria-hidden className="mx-0.5 h-4 w-px bg-(--faint) opacity-40 sm:mx-1" />
        {/* Other root layout → a full page load either way, so a plain
            anchor; the section hash carries over when there is one. */}
        <a
          href={otherHref}
          hrefLang={localeMeta[other].htmlLang}
          lang={localeMeta[other].htmlLang}
          aria-label={ui.language.switchLabel}
          title={ui.language.switchLabel}
          onClick={(e) => {
            // Followed by the browser after this handler runs.
            e.currentTarget.href = `${otherHref}${window.location.hash}`;
          }}
          className="block rounded-full px-2 py-2 font-mono text-[11px] tracking-[0.12em] text-(--muted) transition-colors duration-300 hover:text-(--fg) sm:px-3"
        >
          {ui.language.switchTo}
        </a>
      </motion.nav>
    </motion.header>
  );
}
