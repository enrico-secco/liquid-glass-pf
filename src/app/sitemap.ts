import type { MetadataRoute } from "next";
import { site } from "@/content/content";
import { clientProjects } from "@/content/client-work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), priority: 1 },
    { url: `${site.url}/memphis`, lastModified: new Date(), priority: 0.8 },
    ...clientProjects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: new Date(),
      priority: 0.7,
    })),
    { url: `${site.url}/cv.md`, lastModified: new Date(), priority: 0.6 },
    { url: `${site.url}${site.cv}`, lastModified: new Date(), priority: 0.6 },
  ];
}
