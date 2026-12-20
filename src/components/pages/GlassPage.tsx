import AmbientLight from "@/components/AmbientLight";
import GlassNav from "@/components/GlassNav";
import VariantSwitch from "@/components/VariantSwitch";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import ClientWork from "@/components/sections/ClientWork";
import Engineering from "@/components/sections/Engineering";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import type { Locale } from "@/content/i18n";

/** Variant A — the dark editorial room. Rendered at `/` and `/pt`. */
export default function GlassPage({ lang }: { lang: Locale }) {
  return (
    <>
      <AmbientLight />
      <GlassNav lang={lang} variant="glass" />
      <main>
        <Hero lang={lang} />
        <Work lang={lang} />
        <ClientWork lang={lang} />
        <Engineering lang={lang} />
        <Experience lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <VariantSwitch lang={lang} current="glass" />
    </>
  );
}
