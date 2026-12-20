import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Geist_Mono } from "next/font/google";
import "../globals.css";
import Runtime from "@/components/Runtime";
import LensFilter from "@/components/LensFilter";
import Cursor from "@/components/Cursor";
import MotionProvider from "@/components/MotionProvider";
import { site } from "@/content/content";
import {
  getContent,
  languageAlternates,
  localeMeta,
  localizedPath,
  type Locale,
} from "@/content/i18n";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

/**
 * Shared root document. Each locale has its own root layout — (en)/layout
 * at `/` and pt/layout at `/pt` — so `<html lang>` is right in the static
 * HTML without a dynamic segment or a redirect. Both render this.
 */

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const KEYWORDS: Record<Locale, string[]> = {
  en: ["frontend engineer", "React", "TypeScript", "Next.js", "GraphQL"],
  pt: [
    "engenheiro frontend",
    "desenvolvedor frontend",
    "React",
    "TypeScript",
    "Next.js",
    "GraphQL",
  ],
};

export function rootMetadata(lang: Locale): Metadata {
  const { site: s } = getContent(lang);
  const other: Locale = lang === "en" ? "pt" : "en";
  const home = localizedPath(lang, "/");
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${s.name} — ${s.role}`,
      template: `%s · ${s.name}`,
    },
    description: s.description,
    keywords: [...KEYWORDS[lang], s.name],
    openGraph: {
      title: `${s.name} — ${s.role}`,
      description: s.description,
      url: home,
      siteName: s.name,
      type: "website",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: [localeMeta[other].ogLocale],
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.name} — ${s.role}`,
      description: s.description,
    },
    robots: { index: true, follow: true },
    alternates: {
      canonical: home,
      languages: languageAlternates("/"),
      // Advertise the Markdown rendition (served for LLMs / agents; English only).
      types: { "text/markdown": "/index.md" },
    },
  };
}

/** Metadata for the Neo-Memphis variant page of a locale. */
export function memphisMetadata(lang: Locale): Metadata {
  return {
    title: "Neo-Memphis",
    description: getContent(lang).site.description,
    alternates: {
      canonical: localizedPath(lang, "/memphis"),
      languages: languageAlternates("/memphis"),
    },
  };
}

// Structured data: lets search engines read the portfolio as a Person
// entity (name, role, employer, links) instead of just a web page.
function personJsonLd(lang: Locale) {
  const { site: s, engineering } = getContent(lang);
  const extraTopics =
    lang === "en"
      ? ["Frontend architecture", "Web performance", "End-to-end testing"]
      : ["Arquitetura frontend", "Performance web", "Testes end-to-end"];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: s.name,
    jobTitle: s.role,
    description: s.description,
    email: `mailto:${s.email}`,
    url: `${site.url}${localeMeta[lang].prefix}`,
    image: `${site.url}/opengraph-image`,
    worksFor: { "@type": "Organization", name: "Wiley", url: "https://www.wiley.com" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "UniFil — Centro Universitário Filadélfia",
    },
    // Topics the person is an authority on — feeds knowledge panels / LLM entity facts.
    knowsAbout: [
      ...new Set(engineering.flatMap((g) => g.items).concat(extraTopics)),
    ],
    subjectOf: { "@type": "DigitalDocument", name: "CV", url: `${site.url}/cv.md`, encodingFormat: "text/markdown" },
    address: { "@type": "PostalAddress", addressCountry: "BR" },
    knowsLanguage: ["en", "pt-BR"],
    sameAs: s.socials.map((social) => social.href),
  };
}

export default function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={localeMeta[lang].htmlLang}
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang)) }}
        />
        <Runtime />
        <LensFilter />
        <MotionProvider>{children}</MotionProvider>
        <Cursor />
        <div aria-hidden className="grain" />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
