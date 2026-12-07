import type { MetadataRoute } from "next";
import { recaps } from "@/lib/seo/recaps";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...recaps.flatMap((r) => [r.path, ...r.sections.map((s) => s.path)])];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
