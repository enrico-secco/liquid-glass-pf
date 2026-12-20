import { ogSize, renderOgImage } from "@/app/_shared/og";
import { getContent } from "@/content/i18n";

const { site } = getContent("pt");

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

/** pt-BR link preview — what WhatsApp shows for a /pt link. */
export default function OpengraphImage() {
  return renderOgImage("pt");
}
