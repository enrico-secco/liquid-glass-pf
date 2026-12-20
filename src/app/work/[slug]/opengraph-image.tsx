import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { clientProjects, getClientProject } from "@/content/client-work";
import { site } from "@/content/content";

export const alt = `Client work case study — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return clientProjects.map((p) => ({ slug: p.slug }));
}

/** Link preview: the case study title over the dark room, with the live
 *  site's first screen in a browser frame breaking out of the right edge. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getClientProject(slug)!;
  const shot = await readFile(path.join(process.cwd(), "public", "work", slug, "og-shot.jpg"));
  const shotSrc = `data:image/jpeg;base64,${shot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "#f2f2f4",
          background:
            "radial-gradient(45% 60% at 78% 55%, rgba(227,178,113,0.22), transparent 70%), radial-gradient(40% 50% at 10% 10%, rgba(96,124,220,0.16), transparent 70%), #050506",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 560,
            padding: "72px 0 72px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 20, letterSpacing: 4, color: "rgba(242,242,244,0.58)" }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#4ade80", marginRight: 14 }} />
            CLIENT WORK · LIVE
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, lineHeight: 1.02, letterSpacing: -2.5 }}>{project.client}</div>
            <div style={{ marginTop: 22, fontSize: 24, lineHeight: 1.4, color: "rgba(242,242,244,0.7)" }}>
              {project.type}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "rgba(242,242,244,0.58)" }}>
            {site.name} — {site.role}
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 620,
            top: 110,
            width: 760,
            display: "flex",
            flexDirection: "column",
            borderRadius: 18,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.14)",
            background: "#0d0d10",
            boxShadow: "0 40px 90px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", height: 34, padding: "0 14px", background: "rgba(255,255,255,0.04)" }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: 999, background: "rgba(255,255,255,0.18)", marginRight: 7 }} />
            ))}
            <div style={{ display: "flex", marginLeft: 120, fontSize: 14, color: "rgba(242,242,244,0.58)" }}>{project.domain}</div>
          </div>
          <img src={shotSrc} width={760} height={475} alt="" style={{ objectFit: "cover", objectPosition: "top" }} />
        </div>
      </div>
    ),
    size
  );
}
