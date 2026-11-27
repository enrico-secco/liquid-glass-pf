import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
