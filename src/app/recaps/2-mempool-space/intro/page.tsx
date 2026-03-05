"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "2-mempool-space";
const SECTION_ORDER = ["intro", "phases", "accelerator", "elsalvador", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t(`mc2.card.${prevSlug}.title`), href: `/recaps/${SLUG}/${prevSlug}` } : null,
    nextSection: nextSlug ? { title: t(`mc2.card.${nextSlug}.title`), href: `/recaps/${SLUG}/${nextSlug}` } : null,
  };
}

export default function MempoolIntroPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("intro", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("intro")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "intro");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc2.intro.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc2.intro.desc")}</p>
        </div>

        <ConceptMap
          nodes={[
            { id: "mempool", label: "Mempool.space", x: 300, y: 50, description: "Explorador open source" },
            { id: "opensource", label: "Open Source", x: 120, y: 150, description: "" },
            { id: "multilayer", label: "Multi-Capa", x: 480, y: 150, description: "" },
            { id: "enterprise", label: "Enterprise", x: 120, y: 270, description: "" },
            { id: "accelerator", label: "Accelerator", x: 480, y: 270, description: "" },
            { id: "elsalvador", label: "El Salvador", x: 300, y: 350, description: "" },
          ]}
          edges={[
            { from: "mempool", to: "opensource", label: "" },
            { from: "mempool", to: "multilayer", label: "" },
            { from: "mempool", to: "enterprise", label: "" },
            { from: "mempool", to: "accelerator", label: "" },
            { from: "mempool", to: "elsalvador", label: "" },
          ]}
          height={400}
        />

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">{t("mc2.blockspace.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc2.blockspace.desc")}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <FlashCard front={t("mc2.fc.blockspace.front")} back={t("mc2.fc.blockspace.back")} />
            <FlashCard front={t("mc2.fc.multilayer.front")} back={t("mc2.fc.multilayer.back")} />
          </div>
          <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5 mt-4">
            <p className="text-xs italic leading-relaxed text-muted-foreground">{t("mc2.blockspace.quote")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">{t("mc2.growth.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc2.growth.desc")}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
              <p className="text-xs font-semibold text-foreground">Node Distributions</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Umbrel, Start9, RaspiBlitz, RoninDojo</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
              <p className="text-xs font-semibold text-foreground">Enterprise Clients</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Cash App, BitKey, Kraken, Gemini</p>
            </div>
          </div>
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
        {!completed && (
          <button
            onClick={handleComplete}
            className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            {t("recap.complete")}
          </button>
        )}
      </motion.div>

      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
