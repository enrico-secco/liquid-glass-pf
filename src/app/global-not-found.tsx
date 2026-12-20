import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "@/app/_shared/document";
import { site } from "@/content/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `404 · ${site.name}`,
  robots: { index: false },
};

/**
 * 404 for unmatched URLs (experimental.globalNotFound in next.config.ts):
 * with a root layout per locale there is no single layout to compose it
 * from. The locale is unknown here, so it speaks both.
 */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="en">
      <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
        <p className="font-mono text-[13px] tracking-[0.2em] text-(--muted) uppercase">
          404
        </p>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold tracking-[-0.03em]">
          Page not found
          <span lang="pt-BR" className="block text-(--muted)">
            Página não encontrada
          </span>
        </h1>
        <nav className="flex items-center gap-2">
          <Link href="/" className="chip py-2 text-[13px] hover:text-(--fg)">
            Home
          </Link>
          <Link href="/pt" lang="pt-BR" hrefLang="pt-BR" className="chip py-2 text-[13px] hover:text-(--fg)">
            Início
          </Link>
        </nav>
      </main>
    </RootDocument>
  );
}
