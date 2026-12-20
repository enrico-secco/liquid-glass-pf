import { site } from "@/content/content";
import { ogSize, renderOgImage } from "@/app/_shared/og";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("en");
}
