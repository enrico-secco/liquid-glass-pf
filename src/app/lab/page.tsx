import type { Metadata } from "next";
import GlassLab from "./GlassLab";

// Internal experiment, not part of the portfolio: kept out of search
// engines and out of sitemap.ts on purpose.
export const metadata: Metadata = {
  title: "Glass lab",
  description:
    "Side-by-side test: the portfolio's own Liquid Glass material vs the Liquid Glass UI (WebGL2) kit.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return <GlassLab />;
}
