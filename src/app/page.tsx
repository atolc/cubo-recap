"use client";

import Timeline, { type MasterclassEntry } from "@/components/layout/Timeline";
import HeroSection from "@/components/layout/HeroSection";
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
    },
    {
      slug: "7-internet-infrastructure",
      title: t("mc7.title"),
      date: t("mc7.date"),
      tags: ["Internet", "BGP", "Infrastructure", "Networking", "Security"],
      description: t("mc7.description"),
    },
    {
      slug: "6-protocolo-bitcoin",
      title: t("mc6.title"),
      date: t("mc6.date"),
      tags: ["Bitcoin Core", "C++", "Protocol", "Contributing", "BIPs"],
      description: t("mc6.description"),
    },
    {
      slug: "5-temporal-preference",
      title: t("mc5.title"),
      date: t("mc5.date"),
      tags: ["Praxeology", "Time Preference", "Austrian Economics", "Capital", "Civilization"],
      description: t("mc5.description"),
    },
    {
      slug: "4-where-bitcoin",
      title: t("mc4.title"),
      date: t("mc4.date"),
      tags: ["Timechain", "Mining", "Halving", "Lightning", "Scalability"],
      description: t("mc4.description"),
    },
    {
      slug: "3-how-bitcoin",
      title: t("mc3.title"),
      date: t("mc3.date"),
      tags: ["Cryptography", "Privacy", "eCash", "UTXO", "Cypherpunks"],
      description: t("mc3.description"),
    },
    {
      slug: "2-mempool-space",
      title: t("mc2.title"),
      date: t("mc2.date"),
      tags: ["Mempool", "Block Space", "Mining", "El Salvador"],
      description: t("mc2.description"),
    },
    {
      slug: "1-why-bitcoin",
      title: t("mc1.title"),
      date: t("mc1.date"),
      tags: ["Bitcoin", "Money", "Austrian Economics", "Cypherpunks"],
      description: t("mc1.description"),
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection />

      <section id="timeline" className="scroll-mt-20 px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-3xl mb-12 mt-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {t("landing.timeline")}
          </p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight">
            {t("landing.masterclasses")}
          </h2>
        </div>

        <Timeline entries={masterclasses} />
      </section>
    </div>
  );
}
