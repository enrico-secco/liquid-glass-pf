/**
 * Client work — live sites built outside the day job. Same rule as
 * content.ts: every string lives here, components only lay it out.
 *
 * Every fact and figure below comes from the projects' own repositories
 * and READMEs (jipes-showroom, esiosecco); nothing is invented.
 * Screenshots: scripts/capture-work.mjs (sizes in work-shots.ts).
 */

import { workShots } from "@/content/work-shots";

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
  eyebrow: "Client work · live",
  title: "Shipped for local businesses.",
  intro:
    "Two sites I designed and built end to end for businesses in Londrina, Brazil — both in production.",
  readCaseStudy: "Read case study",
  visitSite: "Visit site",
  live: "Live",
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
    title: "Jipes.com.br — jeep & 4x4 dealer",
    summary:
      "A stock-first dealer site that opens in 0.8 s on a weak phone, with a store panel that publishes, and a real-time 3D Willys.",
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
      "Jipes.com.br sells jeeps and 4x4s from a yard in Londrina. The brief: sell the stock from the first screen — real photos, prices, one tap to WhatsApp — on a phone with weak 4G, and let the store manage its cars without calling a developer.",
      "The first version opened on the 3D Willys and took 3 to 5 s on a low-end phone. Moving the 3D to its own page and making the home stock-first brought the first screen to about 0.8 s on the same phone.",
    ],
    features: [
      {
        id: "home",
        kicker: "01 / Home",
        title: "The stock, from the first screen",
        body: "The whole home arrives as HTML: the first screen is text plus three stock photos, and the motion layer (GSAP + Lenis) loads only after the page is on screen. Measured on the production setup — low-end Android, 4× CPU slowdown, slow 4G — the first screen is complete in about 0.8 s.",
        desktop: { ...j["home-desktop"], alt: "jipes.com.br home on desktop" },
        mobile: { ...j["home-mobile"], alt: "jipes.com.br home on a phone" },
        path: "jipes.com.br",
      },
      {
        id: "estoque",
        kicker: "02 / Stock",
        title: "Filters that live in the URL",
        body: "Type chips plus a filter panel — brand, price and year bands, fuel, traction, gearbox — where a facet only appears when the stock has two or more values for it, and counts follow the other choices. Everything is in the URL, so a filtered link shared on WhatsApp opens already filtered: a one-line inline script applies it before the first paint, and React takes over when it loads.",
        desktop: { ...j["estoque-desktop"], alt: "The /estoque page filtered to trail-ready jeeps" },
        mobile: { ...j["estoque-mobile"], alt: "The filtered stock page on a phone" },
        path: "jipes.com.br/estoque?f=trilha",
      },
      {
        id: "car",
        kicker: "03 / Car pages",
        title: "One page per car, made to be shared",
        body: "Every published car — sold ones included — gets its own page: swipeable gallery with full-screen 2048 px photos, price and “Tenho interesse” (WhatsApp with the car and its link prefilled), spec sheet and similar cars. Each page has its own title, description and share image for WhatsApp and Google, plus schema.org Car data. Photos are cut ahead of time to four widths, as AVIF with a WebP/JPEG fallback.",
        desktop: { ...j["car-desktop"], alt: "A car page on jipes.com.br: gallery, price and interest button" },
        mobile: { ...j["car-mobile"], alt: "A car page on a phone" },
        path: "jipes.com.br/estoque/willys-1972",
      },
      {
        id: "panel",
        kicker: "04 / Store panel",
        title: "A panel that publishes the site",
        body: "The store logs in and manages every car, drafts included: status, the three cars featured on the home, shown or hidden — each tap saves right away. Adding a car takes photos from the gallery or the camera, resized and encoded in the browser and uploaded while the form is still being filled in; what's typed stays in the browser until the save goes through. “Publicar” starts a production build through a Workers Builds deploy hook, and the panel's bar says when the new version is live.",
        // Slot: panel screenshots, captured from a test environment (never
        // the production panel). Add as public/work/jipes/panel-list.webp
        // and panel-form.webp, then set desktop/mobile here.
      },
      {
        id: "divulgar",
        kicker: "05 / Social media",
        title: "Instagram and WhatsApp pieces, made in the browser",
        body: "From a saved car, the panel draws the Instagram carousel (1080×1350), story (1080×1920) and WhatsApp (1080×1080) pieces on a canvas: tick the photos, the first becomes a designed cover with the price and both sellers' numbers, the rest get the logo in the corner. “Compartilhar” hands the whole set to the phone's share sheet; “Baixar” saves it, as a .zip for a carousel. Nothing is stored.",
        // Slot: public/work/jipes/divulgar.webp (test-environment capture).
      },
      {
        id: "willys",
        kicker: "06 / 3D",
        title: "A real-time Willys CJ-5",
        body: "Modeled procedurally in headless Blender from real CJ-5 dimensions, exported as glTF with meshopt (2.8 MB → 620 KB) and rendered with Three.js: physical materials, HDRI lighting, ambient occlusion and bloom. Drag to orbit, tap hotspots to fold the windshield or flash the headlights, repaint it — then scroll, and the camera rig drives it about 15 m down a procedural off-road trail, through a mud puddle that mirrors the jeep.",
        desktop: { ...j["willys-desktop"], alt: "The 3D Willys CJ-5 page at night, with hotspots and the paint configurator" },
        mobile: { ...j["willys-mobile"], alt: "The 3D Willys page on a phone" },
        path: "jipes.com.br/willys",
        link: { label: "Drive the Willys", href: "https://jipes.com.br/willys" },
        highlight: true,
      },
    ],
    architecture: [
      { label: "Rendering", value: "Next.js 16 static export — every page is a file; nothing runs on a server when someone visits." },
      { label: "Hosting", value: "A Cloudflare Worker serves the files; its only server code is /api/* — photo uploads and publish, checked against the Supabase login." },
      { label: "Data", value: "Stock read from Supabase at build time; database rules return only published cars to the public key." },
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
    title: "Esio Secco Despachante — vehicle paperwork",
    summary:
      "A WhatsApp-first landing page for a Detran/PR vehicle paperwork office: no server, no build, every button a message already written.",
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
      { value: "12", label: "services, each one tap to a written WhatsApp message" },
      { value: "1", label: "design system shared with Jipes.com.br" },
    ],
    context: [
      "A Detran/PR vehicle paperwork office in Londrina, working since 1994. The old WordPress site, from 2018, sat on shared hosting whose certificate didn't cover the domain — visitors met a security warning — and it advertised an e-mail nobody read.",
      "Every customer conversation already happened on WhatsApp. The new site just had to get people there with the right message.",
    ],
    features: [
      {
        id: "whatsapp",
        kicker: "01 / Contact",
        title: "Every button is a message already written",
        body: "Each of the 12 services, each situation and each call to action is a wa.me link with its own prefilled message — tap “Pedir pelo WhatsApp” under “Transferência de propriedade” and the office receives exactly that. No e-mail, no backend, nothing to keep running.",
        desktop: { ...e["services-desktop"], alt: "The services grid on esioseccodespachante.com.br, each card with a “Pedir pelo WhatsApp” link" },
        mobile: { ...e["home-mobile"], alt: "Esio Secco on a phone" },
        path: "esioseccodespachante.com.br/#servicos",
      },
      {
        id: "request",
        kicker: "02 / Request form",
        title: "A form that sends nothing",
        body: "The request form looks like any other — service, name, plate, notes — but it doesn't post anywhere: a few lines of JavaScript assemble the message and open WhatsApp with it, ready for the office. Without JavaScript, every button still works as a plain link.",
        desktop: { ...e["request-desktop"], alt: "The request form: service, name, plate and notes, with an “Enviar no WhatsApp” button" },
        path: "esioseccodespachante.com.br/#pedido",
      },
      {
        id: "system",
        kicker: "03 / Design system",
        title: "One design system, two businesses",
        body: "The page reuses the Jipes.com.br design system — the same light theme, tokens, type (Archivo, Big Shoulders Stencil, JetBrains Mono) and components — in plain HTML, CSS and a few lines of JavaScript. The two sites link to each other: the dealer's paperwork is done by the despachante. The same idea as this portfolio, from the other side: one material, two worlds.",
      },
      {
        id: "launch",
        kicker: "04 / Launch",
        title: "A clean move off the old site",
        body: "Static files on a Cloudflare Worker with a preview link for every branch and a secret scan on every pull request. The old WordPress addresses redirect to the matching sections of the new page, so links already shared keep working.",
      },
    ],
    phones: [{ ...e["home-mobile"], alt: "Esio Secco on a phone" }],
  },
];

export type CaseStudyVariant = "glass" | "memphis";

/** Case study URL: each variant has its own route, so a visitor in the
 *  Memphis world stays in it (/memphis/work/<slug>). */
export function caseStudyHref(slug: string, variant?: CaseStudyVariant) {
  return `${variant === "memphis" ? "/memphis" : ""}/work/${slug}`;
}

/** "Back to work" target: the client-work block of the same variant. */
export function backToWorkHref(variant: CaseStudyVariant) {
  return `${variant === "memphis" ? "/memphis" : "/"}#client-work`;
}

export function getClientProject(slug: string) {
  return clientProjects.find((p) => p.slug === slug);
}
