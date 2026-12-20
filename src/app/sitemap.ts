import type { MetadataRoute } from "next";
import { site } from "@/content/content";
import { languageAlternates, locales, localizedPath, type PagePath } from "@/content/i18n";
import { clientProjects } from "@/content/client-work";

const absolute = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

/** Both locales of a page, each listing the full hreflang set. */
function localizedEntries(path: PagePath, priority: number): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([hreflang, p]) => [hreflang, absolute(p)])
  );
  return locales.map((lang) => ({
    url: absolute(localizedPath(lang, path)),
    lastModified: new Date(),
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedEntries("/", 1),
    ...localizedEntries("/memphis", 0.8),
    ...clientProjects.flatMap((p) => localizedEntries(`/work/${p.slug}`, 0.7)),
    ...clientProjects.flatMap((p) => localizedEntries(`/memphis/work/${p.slug}`, 0.6)),
    { url: `${site.url}/cv.md`, lastModified: new Date(), priority: 0.6 },
    { url: `${site.url}${site.cv}`, lastModified: new Date(), priority: 0.6 },
  ];
}
