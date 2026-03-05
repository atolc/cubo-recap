"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "1-why-bitcoin";
const SECTION_ORDER = ["store-of-value", "medium-of-exchange", "unit-of-account", "system-of-control", "synthesis"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t(`mc1.card.${prevSlug}.title`), href: `/recaps/${SLUG}/${prevSlug}` } : null,
    nextSection: nextSlug ? { title: t(`mc1.card.${nextSlug}.title`), href: `/recaps/${SLUG}/${nextSlug}` } : null,
  };
}

export default function UnitOfAccountPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("unit-of-account", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("unit-of-account")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "unit-of-account");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 text-accent text-sm font-bold">
              3
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{t("mc1.uoa.title")}</h1>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc1.uoa.desc")}</p>
        </div>

        <ConceptMap
          nodes={[
            { id: "gold", label: t("mc1.uoa.gold"), x: 300, y: 50, description: "" },
            { id: "notes", label: t("mc1.uoa.notes"), x: 150, y: 160, description: "" },
            { id: "fraction", label: t("mc1.uoa.fraction"), x: 450, y: 160, description: "" },
            { id: "bankrun", label: t("mc1.uoa.bankrun"), x: 150, y: 290, description: "" },
            { id: "bailout", label: t("mc1.uoa.bailout"), x: 450, y: 290, description: "" },
            { id: "fiat", label: t("mc1.uoa.fiat"), x: 300, y: 380, description: "" },
          ]}
          edges={[
            { from: "gold", to: "notes", label: "" },
            { from: "gold", to: "fraction", label: "" },
            { from: "fraction", to: "bankrun", label: "" },
            { from: "bankrun", to: "bailout", label: "" },
            { from: "bailout", to: "fiat", label: "" },
            { from: "notes", to: "fiat", label: "" },
          ]}
          height={440}
        />

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">{t("mc1.uoa.trajectory_title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc1.uoa.trajectory")}</p>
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

      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
