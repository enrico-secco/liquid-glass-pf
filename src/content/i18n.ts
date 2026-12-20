/**
 * Locale layer. English (content.ts) is the source of truth and lives at
 * the unprefixed URLs; pt-BR (content.pt.ts) mirrors it under /pt. The
 * `Content` type is derived from the English module, so a missing or
 * extra key in the Portuguese dictionary fails the type check.
 */
import * as en from "@/content/content";
import { content as pt } from "@/content/content.pt";

export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];

export type Content = {
  site: typeof en.site;
  hero: typeof en.hero;
  projects: en.Project[];
  experience: typeof en.experience;
  engineering: typeof en.engineering;
  about: typeof en.about;
  ui: typeof en.ui;
};

const english: Content = {
  site: en.site,
  hero: en.hero,
  projects: en.projects,
  experience: en.experience,
  engineering: en.engineering,
  about: en.about,
  ui: en.ui,
};

const dictionaries: Record<Locale, Content> = { en: english, pt };

export function getContent(lang: Locale): Content {
  return dictionaries[lang];
}

export const localeMeta: Record<
  Locale,
  { htmlLang: string; ogLocale: string; prefix: string }
> = {
  en: { htmlLang: "en", ogLocale: "en_US", prefix: "" },
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", prefix: "/pt" },
};

/** Page routes every locale has: the two variants of the home and the
 *  case studies in each variant. */
export type PagePath =
  | "/"
  | "/memphis"
  | `/work/${string}`
  | `/memphis/work/${string}`;

/** `/` → `/pt`, `/memphis` → `/pt/memphis`, `/work/x` → `/pt/work/x`
 *  (English stays unprefixed). */
export function localizedPath(lang: Locale, path: PagePath): string {
  const { prefix } = localeMeta[lang];
  if (!prefix) return path;
  return path === "/" ? prefix : `${prefix}${path}`;
}

/** hreflang map for a page — English doubles as x-default. */
export function languageAlternates(path: PagePath) {
  return {
    en: localizedPath("en", path),
    "pt-BR": localizedPath("pt", path),
    "x-default": localizedPath("en", path),
  };
}
