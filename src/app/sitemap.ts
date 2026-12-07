import type { MetadataRoute } from "next";
import { recaps } from "@/lib/seo/recaps";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      images: recaps.map((recap) => absoluteUrl(recap.image)),
    },
    ...recaps.map((recap) => ({
      url: absoluteUrl(recap.path),
      images: [absoluteUrl(recap.image)],
    })),
    ...recaps.flatMap((recap) => recap.sections.map((section) => ({
      url: absoluteUrl(section.path),
    }))),
  ];
}
