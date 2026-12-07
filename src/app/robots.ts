import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

/**
 * Crawlers only read robots.txt at the root of a host, so this one takes effect
 * with a custom domain, not under atolc.github.io/cubo-recap/.
 * `*` also covers AI crawlers (GPTBot, ClaudeBot, PerplexityBot…).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
