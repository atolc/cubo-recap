"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import TransactionSimulator from "@/components/recap-kit/TransactionSimulator";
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

export default function SystemOfControlPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("system-of-control", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("system-of-control")) setCompleted(true);
  }, []);

  const handleSimulatorComplete = useCallback(() => {
    markSectionComplete(SLUG, "system-of-control");
    setCompleted(true);
  }, []);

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
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-sm font-bold">
              4
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{t("mc1.soc.title")}</h1>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc1.soc.desc")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <p className="text-xs font-semibold text-destructive">{t("mc1.soc.exclusion_title")}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("mc1.soc.exclusion_desc")}</p>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <p className="text-xs font-semibold text-destructive">{t("mc1.soc.censorship_title")}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("mc1.soc.censorship_desc")}</p>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <p className="text-xs font-semibold text-destructive">{t("mc1.soc.privacy_title")}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("mc1.soc.privacy_desc")}</p>
          </div>
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-xs font-semibold text-primary">{t("mc1.soc.cypherpunks_title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc1.soc.cypherpunks_desc")}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">{t("mc1.txsim.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc1.txsim.desc")}</p>
          <TransactionSimulator onComplete={handleSimulatorComplete} />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
