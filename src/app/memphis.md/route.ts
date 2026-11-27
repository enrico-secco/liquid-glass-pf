import { portfolioMarkdown, markdownResponse } from "@/content/markdown";

export const dynamic = "force-static";

export function GET() {
  return markdownResponse(portfolioMarkdown());
}
