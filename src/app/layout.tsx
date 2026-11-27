import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import Runtime from "@/components/Runtime";
import LensFilter from "@/components/LensFilter";
import Cursor from "@/components/Cursor";
import { site, engineering } from "@/content/content";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "frontend engineer",
    "React",
    "TypeScript",
    "Next.js",
    "GraphQL",
    site.name,
  ],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  // Advertise the Markdown rendition (served for LLMs / agents).
  alternates: { canonical: "/", types: { "text/markdown": "/index.md" } },
};

// Structured data: lets search engines read the portfolio as a Person
// entity (name, role, employer, links) instead of just a web page.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/opengraph-image`,
  worksFor: { "@type": "Organization", name: "Wiley", url: "https://www.wiley.com" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "UniFil — Centro Universitário Filadélfia",
  },
  // Topics the person is an authority on — feeds knowledge panels / LLM entity facts.
  knowsAbout: [
    ...new Set(engineering.flatMap((g) => g.items).concat(["Frontend architecture", "Web performance", "End-to-end testing"])),
  ],
  subjectOf: { "@type": "DigitalDocument", name: "CV", url: `${site.url}/cv.md`, encodingFormat: "text/markdown" },
  address: { "@type": "PostalAddress", addressCountry: "BR" },
  knowsLanguage: ["en", "pt-BR"],
  sameAs: site.socials.map((s) => s.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Runtime />
        <LensFilter />
        {children}
        <Cursor />
        <div aria-hidden className="grain" />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
