import { translations } from "@/lib/i18n/index";

const es = translations.es;

/**
 * Registry of every indexable route. Feeds metadata, JSON-LD, sitemap.xml,
 * llms.txt and the Open Graph images: add new recaps and sections here.
 */
const REGISTRY = [
  {
    slug: "1-why-bitcoin",
    image: "/images/masterclasses/masterclass-01-por-que-bitcoin.jpg",
    sections: ["store-of-value", "medium-of-exchange", "unit-of-account", "system-of-control", "synthesis"],
    keywords: ["por qué Bitcoin", "funciones del dinero", "historia del dinero", "economía austriaca", "cypherpunks"],
  },
  {
    slug: "2-mempool-space",
    image: "/images/masterclasses/masterclass-02-mempool-space-bitcoin.jpg",
    sections: ["intro", "phases", "accelerator", "elsalvador", "resources"],
    keywords: ["mempool.space", "espacio de bloque", "comisiones de Bitcoin", "minería", "El Salvador"],
  },
  {
    slug: "3-how-bitcoin",
    image: "/images/masterclasses/masterclass-03-como-funciona-bitcoin.jpg",
    sections: ["virtualization", "cryptography", "ecash", "utxo", "resources"],
    keywords: ["cómo funciona Bitcoin", "criptografía", "firmas digitales", "eCash", "UTXO", "doble gasto"],
  },
  {
    slug: "4-where-bitcoin",
    image: "/images/masterclasses/masterclass-04-donde-bitcoin.jpg",
    sections: ["timechain", "mining", "scalability", "lightning", "adoption", "resources"],
    keywords: ["blockchain", "timechain", "halving", "prueba de trabajo", "Lightning Network", "escalabilidad"],
  },
  {
    slug: "5-temporal-preference",
    image: "/images/masterclasses/masterclass-05-preferencia-temporal.jpg",
    sections: ["praxeology", "time-preference", "crusoe-capital", "money", "taxes", "civilization", "resources"],
    keywords: ["preferencia temporal", "praxeología", "economía austriaca", "capital", "acción humana"],
  },
  {
    slug: "6-protocolo-bitcoin",
    image: "/images/masterclasses/masterclass-06-protocolo-bitcoin.jpg",
    sections: ["intro", "file-map", "transactions", "merkle-tree", "consensus", "network", "contribuir", "resources"],
    keywords: ["protocolo Bitcoin", "Bitcoin Core", "contribuir a Bitcoin Core", "árbol de Merkle", "BIPs", "mempool"],
  },
  {
    slug: "7-internet-infrastructure",
    image: "/images/masterclasses/masterclass-07-infraestructura-internet.jpg",
    sections: ["origins", "fundamentals", "bgp", "security", "implementation", "resources"],
    keywords: ["infraestructura de internet", "BGP", "ASN", "RPKI", "peering"],
  },
  {
    slug: "8-lightning-protocol",
    image: "/images/masterclasses/masterclass-08-lightning-network.jpg",
    sections: ["scalability", "channels", "routing", "liquidity", "advanced", "resources"],
    keywords: ["protocolo Lightning", "canales de pago", "HTLC", "onion routing", "liquidez", "L402", "Taproot Assets"],
  },
] as const;

export type RecapSlug = (typeof REGISTRY)[number]["slug"];

/** Fails the build on a missing translation instead of publishing a raw key. */
function text(key: string): string {
  const value = es[key];
  if (!value) throw new Error(`[seo] Missing Spanish translation: ${key}`);
  return value;
}

export const recaps = REGISTRY.map(({ slug, sections, keywords, image }) => {
  const prefix = `mc${slug.split("-")[0]}`;
  return {
    slug,
    prefix,
    image,
    imageAlt: text(`${prefix}.imageAlt`),
    path: `/recaps/${slug}`,
    title: text(`${prefix}.title`),
    description: text(`${prefix}.description`),
    summary: es[`${prefix}.summary`] ?? text(`${prefix}.subtitle`),
    lecture: text(`${prefix}.lecture`),
    keywords: [...keywords] as string[],
    sections: sections.map((section) => ({
      slug: section as string,
      path: `/recaps/${slug}/${section}`,
      title: text(`${prefix}.card.${section}.title`),
      description: text(`${prefix}.card.${section}.desc`),
    })),
  };
});

export type Recap = (typeof recaps)[number];

export function getRecap(slug: RecapSlug): Recap {
  return recaps.find((r) => r.slug === slug)!;
}

export function getSection(recap: Recap, slug: string) {
  const section = recap.sections.find((s) => s.slug === slug);
  if (!section) throw new Error(`[seo] Unknown section: ${recap.slug}/${slug}`);
  return section;
}

/** Flashcards (`mcN.fc.<id>.front` / `.back`) as term + definition pairs. */
export function getGlossary(recap: Recap) {
  return Object.keys(es)
    .filter((k) => k.startsWith(`${recap.prefix}.fc.`) && k.endsWith(".front"))
    .map((k) => ({ term: es[k], definition: text(k.replace(/\.front$/, ".back")) }));
}

/** Q&A pairs: `<id>.q` / `<id>.a`, or `<id>` / `<id>.a` (recap 6). */
export function getQA(recap: Recap) {
  return Object.keys(es)
    .filter((k) => k.startsWith(`${recap.prefix}.qa`) && k.endsWith(".a"))
    .map((k) => {
      const id = k.slice(0, -2);
      return { question: es[`${id}.q`] ?? text(id), answer: es[k] };
    });
}
