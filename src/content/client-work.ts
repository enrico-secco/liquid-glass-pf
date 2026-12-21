/**
 * Client work — live sites built outside the day job. Same rule as
 * content.ts: every string lives here, components only lay it out.
 *
 * Every fact and figure below comes from the projects' own repositories
 * and READMEs (jipes-showroom, esiosecco); nothing is invented.
 * Screenshots: scripts/capture-work.mjs (sizes in work-shots.ts).
 */

import { workShots } from "@/content/work-shots";
import { clientProjectsPt, clientWorkCopyPt } from "@/content/client-work.pt";
import { localizedPath, type Locale } from "@/content/i18n";

export type Shot = { src: string; width: number; height: number };
export type FramedShot = Shot & { alt: string };

export type Feature = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  /** Desktop and/or phone capture shown beside the text. A feature with no
   *  shots renders as text only. */
  desktop?: FramedShot;
  mobile?: FramedShot;
  /** URL shown in the browser frame's address bar. */
  path?: string;
  link?: { label: string; href: string };
  /** Dark, full-bleed treatment — reserved for the 3D page. */
  highlight?: boolean;
};

export type ClientProject = {
  slug: string;
  client: string;
  title: string;
  /** One line under the title on the home card. */
  summary: string;
  url: string;
  domain: string;
  year: string;
  role: string;
  type: string;
  tech: string[];
  /** Home card visuals. */
  cover: {
    full: FramedShot; // full-page capture that scrolls on hover
    mobile: FramedShot;
    desktop: FramedShot; // first screen, used as poster / OG
  };
  stats: { value: string; label: string }[];
  context: string[];
  features: Feature[];
  architecture?: { label: string; value: string }[];
  /** Phone gallery at the end of the case study. */
  phones: FramedShot[];
  /** Click-to-load live iframe of the public home. */
  livePreview?: boolean;
};

const j = workShots.jipes;
const e = workShots.esiosecco;

export const clientWorkCopy = {
  eyebrow: "Client work",
  sectionTitle: "Client work",
  intro:
    "Two sites I designed and built for businesses in Londrina, both in production.",
  readCaseStudy: "Read case study",
  /** Page title suffix: "<client> — case study". */
  caseStudy: "case study",
  visitSite: "Visit site",
  backToWork: "Back to work",
  nextProject: "Next project",
  meta: { client: "Client", year: "Year", role: "Role", type: "Type", site: "Live site" },
  sections: {
    context: "Context",
    built: "What I built",
    architecture: "Architecture",
    stack: "Stack",
    phones: "On a phone",
  },
  livePreview: {
    open: "Open live preview",
    hint: "Loads the real site inside this page",
    close: "Close preview",
    frameTitle: (domain: string) => `Live preview of ${domain}`,
  },
};

export const clientProjects: ClientProject[] = [
  {
    slug: "jipes",
    client: "Jipes.com.br",
    title: "Jipes.com.br, a jeep and 4x4 dealer",
    summary:
      "A jeep dealer's site that shows the stock on the first screen in about 0.8\u00a0s on a low-end phone, managed by the store through its own panel.",
    url: "https://jipes.com.br",
    domain: "jipes.com.br",
    year: "2026",
    role: "Design & engineering",
    type: "Dealer website · store panel · 3D",
    tech: ["Next.js 16", "React 19", "TypeScript", "Three.js", "Supabase", "Cloudflare Workers", "R2"],
    cover: {
      full: { ...j["home-full"], alt: "The full jipes.com.br home page: hero with featured jeeps, stock carousel, categories, trail band, how to buy and contact" },
      mobile: { ...j["home-mobile"], alt: "jipes.com.br home on a phone" },
      desktop: { ...j["home-desktop"], alt: "jipes.com.br home: “Jipes e 4x4 à venda em Londrina” with three featured jeeps dealt like cards" },
    },
    stats: [
      { value: "~0.8 s", label: "first screen, low-end Android on slow 4G" },
      { value: "~650 KB", label: "whole home, scrolled to the end" },
      { value: "1–2 min", label: "from “Publicar” in the panel to live" },
      { value: "620 KB", label: "3D model, down from 2.8 MB (glTF + meshopt)" },
    ],
    context: [
      "Jipes.com.br sells jeeps and 4x4s from a yard in Londrina. The site had to show real stock, with photos, prices and a WhatsApp button, on the first screen of a phone with weak 4G. The store also needed to add and edit cars without depending on a developer.",
      "The first version opened on the 3D Willys and took 3 to 5 s to load on a low-end phone. Moving the 3D to its own page and building the home around the stock brought the first screen to about 0.8 s on the same phone.",
    ],
    features: [
      {
        id: "home",
        kicker: "01 / Home",
        title: "Stock on the first screen",
        body: "The home is plain HTML. The first screen is text and three stock photos, and the animation code (GSAP and Lenis) loads after the page is visible. On the production site, with a low-end Android, the CPU slowed 4× and slow 4G, the first screen finishes in about 0.8 s.",
        desktop: { ...j["home-desktop"], alt: "jipes.com.br home on desktop" },
        mobile: { ...j["home-mobile"], alt: "jipes.com.br home on a phone" },
        path: "jipes.com.br",
      },
      {
        id: "estoque",
        kicker: "02 / Stock",
        title: "Filters you can share",
        body: "Visitors filter by type, brand, price, year, fuel, traction and gearbox. A filter only appears when the stock has at least two options for it, and the counts update as you choose. The filters are kept in the URL, so a link sent on WhatsApp opens with the same filters: a one-line inline script applies them before the first paint, and React takes over when it loads.",
        desktop: { ...j["estoque-desktop"], alt: "The /estoque page filtered to trail-ready jeeps" },
        mobile: { ...j["estoque-mobile"], alt: "The filtered stock page on a phone" },
        path: "jipes.com.br/estoque?f=trilha",
      },
      {
        id: "car",
        kicker: "03 / Car pages",
        title: "A page for every car",
        body: "Every published car has its own page, sold ones included. It has a swipeable gallery with full-screen 2048 px photos, the price, a “Tenho interesse” button that opens WhatsApp with the car and its link filled in, the spec sheet and similar cars. Each page has its own title, description and share image for WhatsApp and Google, plus schema.org Car data. Photos are resized ahead of time to four widths, in AVIF with a WebP or JPEG fallback.",
        desktop: { ...j["car-desktop"], alt: "A car page on jipes.com.br: gallery, price and interest button" },
        mobile: { ...j["car-mobile"], alt: "A car page on a phone" },
        path: "jipes.com.br/estoque/willys-1972",
      },
      {
        id: "panel",
        kicker: "04 / Store panel",
        title: "The store's panel",
        body: "The store logs in to manage every car, drafts included: its status, which three cars are featured on the home, and whether it's shown. Each tap saves right away. To add a car, they pick photos from the gallery or take them with the camera, and the browser resizes and uploads them while the form is still being filled in. What they type stays in the browser until the save goes through. “Publicar” starts a production build through a Workers Builds deploy hook, and the panel shows when the new version is live.",
        // Captured from the panel running locally against a mocked Supabase:
        // the cars, prices and photos are the public stock, never the
        // production panel or its database.
        desktop: { ...j["panel-list"], alt: "The panel's car list: featured cars first, each with its status, featured slot, a shown-on-site switch and a Divulgar button" },
        mobile: { ...j["panel-form"], alt: "Editing a car on a phone: choose photos or take one, drag to reorder, the first is the cover" },
        path: "jipes.com.br/admin",
      },
      {
        id: "divulgar",
        kicker: "05 / Social media",
        title: "Social media posts from the panel",
        body: "For a saved car, the panel draws the Instagram carousel (1080×1350), story (1080×1920) and WhatsApp (1080×1080) images on a canvas. The store picks the photos. The first one becomes a cover with the price and both sellers' numbers, and the others get the logo in a corner. “Compartilhar” opens the phone's share sheet with all of them and “Baixar” saves them, as a .zip for a carousel. The images are made on the device and never stored.",
        // Same local mock as the panel; the sellers' names and numbers on
        // the covers are swapped for placeholders.
        desktop: { ...j["divulgar"], alt: "The Divulgar page: the photos to use, and the carousel, story and WhatsApp covers drawn with the car, price and logo" },
        mobile: { ...j["divulgar-mobile"], alt: "The Instagram carousel cover on a phone, with Compartilhar, Baixar and Copiar legenda" },
        path: "jipes.com.br/admin/divulgar",
      },
      {
        id: "willys",
        kicker: "06 / 3D",
        title: "A real-time Willys CJ-5",
        body: "I modeled it procedurally in headless Blender from real CJ-5 dimensions, exported it as glTF with meshopt (2.8 MB down to 620 KB) and rendered it with Three.js. You can orbit it, tap hotspots to fold the windshield or flash the headlights, and repaint it. Scrolling drives it about 15 m down an off-road trail and through a mud puddle that reflects the jeep.",
        desktop: { ...j["willys-desktop"], alt: "The 3D Willys CJ-5 page at night, with hotspots and the paint configurator" },
        mobile: { ...j["willys-mobile"], alt: "The 3D Willys page on a phone" },
        path: "jipes.com.br/willys",
        link: { label: "Drive the Willys", href: "https://jipes.com.br/willys" },
        highlight: true,
      },
    ],
    architecture: [
      { label: "Rendering", value: "Next.js 16 static export. Every page is a file, and nothing runs on a server when someone visits." },
      { label: "Hosting", value: "A Cloudflare Worker serves the files. Its only server code is /api/*, for photo uploads and publishing, checked against the Supabase login." },
      { label: "Data", value: "The stock is read from Supabase at build time, and database rules return only published cars to the public key." },
      { label: "Photos", value: "Cloudflare R2, pre-cut to 400/800/1200/2048 px as AVIF plus a fallback, picked by a custom next/image loader." },
      { label: "Workflow", value: "Preview link per branch, secret scan (gitleaks) on every pull request, 301s for every old WordPress address." },
    ],
    phones: [
      { ...j["home-mobile"], alt: "Home on a phone" },
      { ...j["estoque-mobile"], alt: "Filtered stock on a phone" },
      { ...j["car-mobile"], alt: "Car page on a phone" },
      { ...j["willys-mobile"], alt: "3D Willys on a phone" },
    ],
    livePreview: true,
  },
  {
    slug: "esiosecco",
    client: "Esio Secco Despachante",
    title: "Esio Secco Despachante, vehicle paperwork",
    summary:
      "A landing page for a Detran/PR vehicle paperwork office in Londrina. Every button opens WhatsApp with the request already written.",
    url: "https://esioseccodespachante.com.br",
    domain: "esioseccodespachante.com.br",
    year: "2026",
    role: "Design & engineering",
    type: "Landing page",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    cover: {
      full: { ...e["home-full"], alt: "The full esioseccodespachante.com.br page: hero, services, e-signature, about, request form, how it works, FAQ and contact" },
      mobile: { ...e["home-mobile"], alt: "esioseccodespachante.com.br on a phone" },
      desktop: { ...e["home-desktop"], alt: "esioseccodespachante.com.br hero: “Documentação veicular resolvida.”" },
    },
    stats: [
      { value: "0", label: "servers, databases or build steps" },
      { value: "12", label: "services, each one tap away on WhatsApp" },
      { value: "1", label: "design system shared with Jipes.com.br" },
    ],
    context: [
      "A Detran/PR vehicle paperwork office in Londrina, in business since 1994. The previous site was a 2018 WordPress install on shared hosting whose certificate didn't cover the domain, so visitors saw a security warning. It also listed an e-mail address the office didn't use.",
      "Customers already talked to the office on WhatsApp, so the new site sends them there with the right message.",
    ],
    features: [
      {
        id: "whatsapp",
        kicker: "01 / Contact",
        title: "Requests go straight to WhatsApp",
        body: "Each of the 12 services, and every other button on the page, is a wa.me link with its own message. Tapping “Pedir pelo WhatsApp” under “Transferência de propriedade” sends the office exactly that request. There's no e-mail inbox or backend to maintain.",
        desktop: { ...e["services-desktop"], alt: "The services grid on esioseccodespachante.com.br, each card with a “Pedir pelo WhatsApp” link" },
        mobile: { ...e["home-mobile"], alt: "Esio Secco on a phone" },
        path: "esioseccodespachante.com.br/#servicos",
      },
      {
        id: "request",
        kicker: "02 / Request form",
        title: "A form that opens WhatsApp",
        body: "The request form asks for the service, name, plate and notes, but it doesn't post anywhere. A few lines of JavaScript put the message together and open WhatsApp with it. Without JavaScript, every button still works as a plain link.",
        desktop: { ...e["request-desktop"], alt: "The request form: service, name, plate and notes, with an “Enviar no WhatsApp” button" },
        path: "esioseccodespachante.com.br/#pedido",
      },
      {
        id: "system",
        kicker: "03 / Design system",
        title: "Same design system as Jipes",
        body: "The page reuses the Jipes.com.br design system (light theme, tokens, the Archivo, Big Shoulders Stencil and JetBrains Mono fonts, and components) in plain HTML, CSS and a little JavaScript. The two sites link to each other, since the office handles the dealer's paperwork.",
      },
      {
        id: "launch",
        kicker: "04 / Launch",
        title: "Moving off the old site",
        body: "Static files on a Cloudflare Worker, with a preview link for every branch and a secret scan on every pull request. Old WordPress addresses redirect to the matching section of the new page, so links people already shared still work.",
      },
    ],
    phones: [{ ...e["home-mobile"], alt: "Esio Secco on a phone" }],
  },
];

export type ClientWorkCopy = typeof clientWorkCopy;

/** Client work in a language. English (this file) is the source; the
 *  pt-BR text lives in client-work.pt.ts, typed against these shapes. */
export function getClientWork(lang: Locale): {
  copy: ClientWorkCopy;
  projects: ClientProject[];
} {
  return lang === "pt"
    ? { copy: clientWorkCopyPt, projects: clientProjectsPt }
    : { copy: clientWorkCopy, projects: clientProjects };
}

export type CaseStudyVariant = "glass" | "memphis";

/** Case study URL: each variant has its own route, so a visitor in the
 *  Memphis world stays in it (/memphis/work/<slug>), and each language
 *  its own prefix (/pt/work/<slug>). */
export function caseStudyHref(slug: string, variant?: CaseStudyVariant, lang: Locale = "en") {
  return localizedPath(lang, variant === "memphis" ? `/memphis/work/${slug}` : `/work/${slug}`);
}

/** "Back to work" target: the client-work block of the same variant and
 *  language. */
export function backToWorkHref(variant: CaseStudyVariant, lang: Locale = "en") {
  return `${localizedPath(lang, variant === "memphis" ? "/memphis" : "/")}#client-work`;
}

export function getClientProject(slug: string, lang: Locale = "en") {
  return getClientWork(lang).projects.find((p) => p.slug === slug);
}
