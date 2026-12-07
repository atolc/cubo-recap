"use client";

import Timeline, { type MasterclassEntry } from "@/components/layout/Timeline";
import HeroSection from "@/components/layout/HeroSection";
import { SectionHeading } from "ues-ui";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const { t } = useI18n();

  const masterclasses: MasterclassEntry[] = [
    {
      slug: "8-lightning-protocol",
      title: t("mc8.title"),
      date: t("mc8.date"),
      tags: ["Lightning", "HTLC", "Canales", "Liquidez", "L402"],
      description: t("mc8.description"),
      image: "/images/masterclasses/masterclass-08-lightning-network.jpg",
      imageAlt: t("mc8.imageAlt"),
    },
    {
      slug: "7-internet-infrastructure",
      title: t("mc7.title"),
      date: t("mc7.date"),
      tags: ["Internet", "BGP", "Infrastructure", "Networking", "Security"],
      description: t("mc7.description"),
      image: "/images/masterclasses/masterclass-07-infraestructura-internet.jpg",
      imageAlt: t("mc7.imageAlt"),
    },
    {
      slug: "6-protocolo-bitcoin",
      title: t("mc6.title"),
      date: t("mc6.date"),
      tags: ["Bitcoin Core", "C++", "Protocol", "Contributing", "BIPs"],
      description: t("mc6.description"),
      image: "/images/masterclasses/masterclass-06-protocolo-bitcoin.jpg",
      imageAlt: t("mc6.imageAlt"),
    },
    {
      slug: "5-temporal-preference",
      title: t("mc5.title"),
      date: t("mc5.date"),
      tags: ["Praxeology", "Time Preference", "Austrian Economics", "Capital", "Civilization"],
      description: t("mc5.description"),
      image: "/images/masterclasses/masterclass-05-preferencia-temporal.jpg",
      imageAlt: t("mc5.imageAlt"),
    },
    {
      slug: "4-where-bitcoin",
      title: t("mc4.title"),
      date: t("mc4.date"),
      tags: ["Timechain", "Mining", "Halving", "Lightning", "Scalability"],
      description: t("mc4.description"),
      image: "/images/masterclasses/masterclass-04-donde-bitcoin.jpg",
      imageAlt: t("mc4.imageAlt"),
    },
    {
      slug: "3-how-bitcoin",
      title: t("mc3.title"),
      date: t("mc3.date"),
      tags: ["Cryptography", "Privacy", "eCash", "UTXO", "Cypherpunks"],
      description: t("mc3.description"),
      image: "/images/masterclasses/masterclass-03-como-funciona-bitcoin.jpg",
      imageAlt: t("mc3.imageAlt"),
    },
    {
      slug: "2-mempool-space",
      title: t("mc2.title"),
      date: t("mc2.date"),
      tags: ["Mempool", "Block Space", "Mining", "El Salvador"],
      description: t("mc2.description"),
      image: "/images/masterclasses/masterclass-02-mempool-space-bitcoin.jpg",
      imageAlt: t("mc2.imageAlt"),
    },
    {
      slug: "1-why-bitcoin",
      title: t("mc1.title"),
      date: t("mc1.date"),
      tags: ["Bitcoin", "Money", "Austrian Economics", "Cypherpunks"],
      description: t("mc1.description"),
      image: "/images/masterclasses/masterclass-01-por-que-bitcoin.jpg",
      imageAlt: t("mc1.imageAlt"),
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      <section id="timeline" className="scroll-mt-24 px-4 pb-24 sm:px-6">
        <SectionHeading
          className="mx-auto mb-12 mt-12 max-w-3xl text-center"
          eyebrow={t("landing.timeline")}
          title={t("landing.masterclasses")}
        />

        <Timeline entries={masterclasses} />
      </section>
    </div>
  );
}
