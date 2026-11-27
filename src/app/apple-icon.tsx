import { ImageResponse } from "next/og";
import Monogram from "./_brand/Monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS applies its own rounded mask, so the square stays unrounded.
export default function AppleIcon() {
  return new ImageResponse(<Monogram size={180} radius={0} />, size);
}
