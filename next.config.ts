import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client-work screenshots (public/work/) are served as AVIF where the
  // browser supports it — a fraction of the WebP size for flat UI captures.
  images: { formats: ["image/avif", "image/webp"] },
  // Content negotiation: agents that ask for Markdown on a page URL get the
  // Markdown rendition instead of HTML (e.g. `curl -H "Accept: text/markdown" /`).
  async rewrites() {
    const wantsMarkdown = [
      { type: "header" as const, key: "accept", value: ".*text/markdown.*" },
    ];
    return {
      beforeFiles: [
        { source: "/", has: wantsMarkdown, destination: "/index.md" },
        { source: "/memphis", has: wantsMarkdown, destination: "/memphis.md" },
      ],
    };
  },
};

export default nextConfig;
