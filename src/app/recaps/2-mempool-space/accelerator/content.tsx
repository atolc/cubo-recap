"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import AcceleratorDemo from "@/components/recap-kit/AcceleratorDemo";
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

export default function MempoolAcceleratorPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("accelerator", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("accelerator")) setCompleted(true);
  }, []);

  const handleDemoComplete = useCallback(() => {
    markSectionComplete(SLUG, "accelerator");
    setCompleted(true);
  }, []);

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
          <h1 className="text-2xl font-bold tracking-tight">{t("mc2.accelerator.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc2.accelerator.desc")}</p>
        </div>

        <FlashCard front={t("mc2.fc.outofband.front")} back={t("mc2.fc.outofband.back")} />

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">Mechanism:</p>
          <ol className="mt-2 space-y-1 text-xs text-muted-foreground list-decimal list-inside">
            <li>User pays Mempool (via Lightning or card)</li>
            <li>Mempool relays request to all partner pools</li>
            <li>Pool adds transaction to block template (out-of-band data)</li>
            <li>When a partner pool mines the block, the transaction confirms</li>
          </ol>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">
            {t("mc2.acc.title")} — Demo
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">
            Try the interactive accelerator simulation. Adjust network congestion and accelerate a stuck transaction using out-of-band fees.
          </p>
          <AcceleratorDemo
            onAccelerate={handleDemoComplete}
            labels={{
              title: t("mc2.acc.title"),
              congestionLabel: t("mc2.acc.congestion"),
              yourTx: t("mc2.acc.yourTx"),
              status: t("mc2.acc.status"),
              pending: t("mc2.acc.pending"),
              waitTime: t("mc2.acc.waitTime"),
              accelerateBtn: t("mc2.acc.btn"),
              broadcasting: t("mc2.acc.broadcasting"),
              accelerated: t("mc2.acc.accelerated"),
              confirmed: t("mc2.acc.confirmed"),
              confirmTime: t("mc2.acc.confirmTime"),
              reset: t("mc2.acc.reset"),
              inBand: t("mc2.acc.inBand"),
              outOfBand: t("mc2.acc.outOfBand"),
              inBandDesc: t("mc2.acc.inBandDesc"),
              outOfBandDesc: t("mc2.acc.outOfBandDesc"),
            }}
          />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
