/**
 * "ES." monogram — the same mark as the nav brand, rendered by next/og
 * for the favicon (icon.tsx) and the iOS home-screen icon (apple-icon.tsx).
 * Dark room, warm backlight, accent period: the site's palette in 32px.
 */
export default function Monogram({ size, radius }: { size: number; radius: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius,
        background:
          "radial-gradient(80% 80% at 30% 85%, rgba(227,178,113,0.35), transparent 70%), #08080b",
        color: "#f2f2f4",
        fontSize: size * 0.5,
        fontWeight: 700,
        letterSpacing: -size * 0.03,
      }}
    >
      ES
      <span style={{ color: "#e3b271" }}>.</span>
    </div>
  );
}
