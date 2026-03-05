"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import AccordionQA from "@/components/recap-kit/AccordionQA";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, markRecapComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "2-mempool-space";
const SECTION_ORDER = ["intro", "phases", "accelerator", "elsalvador", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  return {
    prevSection: prevSlug ? { title: t(`mc2.card.${prevSlug}.title`), href: `/recaps/${SLUG}/${prevSlug}` } : null,
    nextSection: null,
  };
}

export default function MempoolResourcesPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection } = getNav("resources", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("resources")) setCompleted(true);
  }, []);

  const handleComplete = useCallback(() => {
    markSectionComplete(SLUG, "resources");
    markRecapComplete(SLUG);
    setCompleted(true);
  }, []);

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc2.qa.title")}</h1>
          <AccordionQA
            items={[
              { question: t("mc2.qa1.q"), answer: t("mc2.qa1.a") },
              { question: t("mc2.qa2.q"), answer: t("mc2.qa2.a") },
              { question: t("mc2.qa3.q"), answer: t("mc2.qa3.a") },
            ]}
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-4">{t("mc2.resources.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc2.resources.desc")}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Mempool.space</p>
              <p className="mt-1 text-[10px] text-muted-foreground">mempool.space — Open source block explorer</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">GitHub</p>
              <p className="mt-1 text-[10px] text-muted-foreground">github.com/mempool/mempool</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">bitcoin.gov</p>
              <p className="mt-1 text-[10px] text-muted-foreground">El Salvador national Bitcoin tracker</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Mempool Accelerator</p>
              <p className="mt-1 text-[10px] text-muted-foreground">mempool.space/accelerator</p>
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

      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
    </div>
  );
}
