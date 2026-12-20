import { ImageResponse } from "next/og";
import { getContent, type Locale } from "@/content/i18n";

export const ogSize = { width: 1200, height: 630 };

/** Link preview (LinkedIn, Slack, WhatsApp, X): the hero, flattened.
 *  Rendered per locale by
 *  app/opengraph-image.tsx and app/pt/opengraph-image.tsx. */
export function renderOgImage(lang: Locale) {
  const { site, hero } = getContent(lang);
  const [first, last] = site.name.split(" ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#f2f2f4",
          background:
            "radial-gradient(45% 60% at 82% 70%, rgba(227,178,113,0.22), transparent 70%), radial-gradient(40% 50% at 95% 15%, rgba(96,124,220,0.16), transparent 70%), #050506",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "rgba(242,242,244,0.58)" }}>
          {site.role.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 0.95, letterSpacing: -5 }}>
          <span>{first}</span>
          <span style={{ paddingLeft: 90, color: "rgba(242,242,244,0.58)" }}>{last}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", maxWidth: 620, fontSize: 28, lineHeight: 1.35, color: "rgba(242,242,244,0.7)" }}>
            {site.statement}
          </div>
          <div style={{ display: "flex", flexShrink: 0, whiteSpace: "nowrap", fontSize: 22, color: "rgba(242,242,244,0.58)" }}>
            {hero.stack.join(" · ")}
          </div>
        </div>
      </div>
    ),
    ogSize
  );
}
