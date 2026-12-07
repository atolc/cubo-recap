import type { Metadata } from "next";
import { getRecap, getSection, recaps, type RecapSlug } from "./recaps";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, absoluteUrl } from "./site";

interface PageSeo {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  type: "website" | "article";
  keywords?: string[];
}

function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
  type,
  keywords,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(image), width: imageWidth, height: imageHeight, alt: imageAlt }];
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, images, siteName: SITE_NAME, locale: "es_SV" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function homeMetadata(): Metadata {
  return buildMetadata({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
    image: "/images/masterclasses/masterclass-01-por-que-bitcoin.jpg",
    imageAlt: "Del trueque y las monedas al dinero digital: la evolución que explica por qué Bitcoin.",
    imageWidth: 1200,
    imageHeight: 675,
    type: "website",
    keywords: ["Bitcoin", "aprender Bitcoin", "curso de Bitcoin en español", "Cubo+", "Plan B Network", "Lightning Network"],
  });
}

export function recapMetadata(slug: RecapSlug): Metadata {
  const recap = getRecap(slug);
  return buildMetadata({
    title: `${recap.title} | ${SITE_NAME}`,
    description: recap.description,
    path: recap.path,
    image: recap.image,
    imageAlt: recap.imageAlt,
    imageWidth: 1200,
    imageHeight: 675,
    type: "article",
    keywords: recap.keywords,
  });
}

export function sectionMetadata(slug: RecapSlug, sectionSlug: string): Metadata {
  const recap = getRecap(slug);
  const section = getSection(recap, sectionSlug);
  // Section titles repeat across recaps ("Recursos"), so the recap title keeps them unique.
  return buildMetadata({
    title: `${section.title} — ${recap.title} | ${SITE_NAME}`,
    description: `${section.description} Parte del recap interactivo «${recap.title}».`,
    path: section.path,
    image: recap.image,
    imageAlt: recap.imageAlt,
    imageWidth: 1200,
    imageHeight: 675,
    type: "article",
    keywords: recap.keywords,
  });
}

const WEBSITE_ID = `${absoluteUrl("/")}#website`;

const learningResource = {
  "@type": "LearningResource",
  inLanguage: "es",
  isAccessibleForFree: true,
  learningResourceType: "Recapitulación interactiva",
};

function breadcrumbs(items: { title: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ title: SITE_NAME, path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.title,
      item: absoluteUrl(item.path),
    })),
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        description: SITE_DESCRIPTION,
        inLanguage: "es",
      },
      {
        "@type": "ItemList",
        name: "Masterclasses de Bitcoin",
        itemListElement: recaps.map((recap, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: recap.title,
          url: absoluteUrl(recap.path),
        })),
      },
    ],
  };
}

export function recapJsonLd(slug: RecapSlug) {
  const recap = getRecap(slug);
  const url = absoluteUrl(recap.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...learningResource,
        "@id": `${url}#recap`,
        url,
        name: recap.title,
        description: recap.description,
        abstract: recap.summary,
        image: absoluteUrl(recap.image),
        keywords: recap.keywords.join(", "),
        isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: absoluteUrl("/") },
        hasPart: recap.sections.map((s) => ({
          "@type": "LearningResource",
          name: s.title,
          description: s.description,
          url: absoluteUrl(s.path),
        })),
      },
      breadcrumbs([recap]),
    ],
  };
}

export function sectionJsonLd(slug: RecapSlug, sectionSlug: string) {
  const recap = getRecap(slug);
  const section = getSection(recap, sectionSlug);
  const recapUrl = absoluteUrl(recap.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...learningResource,
        url: absoluteUrl(section.path),
        name: section.title,
        description: section.description,
        position: recap.sections.indexOf(section) + 1,
        isPartOf: { "@type": "LearningResource", "@id": `${recapUrl}#recap`, name: recap.title, url: recapUrl },
      },
      breadcrumbs([recap, section]),
    ],
  };
}
