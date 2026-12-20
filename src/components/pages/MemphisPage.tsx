import GlassNav from "@/components/GlassNav";
import VariantSwitch from "@/components/VariantSwitch";
import Environment from "@/components/memphis/Environment";
import Traveler from "@/components/memphis/Traveler";
import MemphisHero from "@/components/memphis/MemphisHero";
import MemphisWork from "@/components/memphis/MemphisWork";
import MemphisClientWork from "@/components/memphis/MemphisClientWork";
import MemphisStack from "@/components/memphis/MemphisStack";
import MemphisExperience from "@/components/memphis/MemphisExperience";
import MemphisContact from "@/components/memphis/MemphisContact";
import type { Locale } from "@/content/i18n";

/**
 * Variant B (MEMPHIS_SPEC.md): the same Liquid Glass interface system
 * dropped inside a living Neo-Memphis world. Every token the glass
 * reads is re-declared by the .memphis scope; the components are shared.
 * Rendered at `/memphis` and `/pt/memphis`.
 */
export default function MemphisPage({ lang }: { lang: Locale }) {
  return (
    <div className="memphis relative min-h-screen">
      <Environment />
      <Traveler />
      <GlassNav lang={lang} variant="memphis" />
      <main className="relative z-10">
        <MemphisHero lang={lang} />
        <MemphisWork lang={lang} />
        <MemphisClientWork lang={lang} />
        <MemphisStack lang={lang} />
        <MemphisExperience lang={lang} />
        <MemphisContact lang={lang} />
      </main>
      <VariantSwitch lang={lang} current="memphis" />
    </div>
  );
}
