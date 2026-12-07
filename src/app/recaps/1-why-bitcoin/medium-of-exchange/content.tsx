"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import MetalComparison from "@/components/recap-kit/MetalComparison";
import DebasementSlider from "@/components/recap-kit/DebasementSlider";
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

export default function MediumOfExchangePage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("medium-of-exchange", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("medium-of-exchange")) setCompleted(true);
  }, []);

  const handleQuizCorrect = useCallback(() => {
    markSectionComplete(SLUG, "medium-of-exchange");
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
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
              2
            </div>
            <h1 className="text-2xl font-bold tracking-tight">{t("mc1.moe.title")}</h1>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc1.moe.desc")}</p>
        </div>

        <MetalComparison />

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">{t("mc1.trilemma.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc1.trilemma.desc")}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">{t("mc1.debasement.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc1.debasement.desc")}</p>
          <DebasementSlider />
          <div className="grid gap-4 sm:grid-cols-2 mt-4">
            <FlashCard front={t("mc1.fc.shrinkflation.front")} back={t("mc1.fc.shrinkflation.back")} />
            <FlashCard front={t("mc1.fc.skimpflation.front")} back={t("mc1.fc.skimpflation.back")} />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-4">{t("mc1.checkpoint.moe")}</h2>
          <MiniQuiz
            question={t("mc1.quiz2.q")}
            options={[
              { label: t("mc1.quiz2.a.a"), value: "a" },
              { label: t("mc1.quiz2.a.b"), value: "b" },
              { label: t("mc1.quiz2.a.c"), value: "c" },
              { label: t("mc1.quiz2.a.d"), value: "d" },
            ]}
            correctValue="b"
            explanation={t("mc1.quiz2.explanation")}
            onCorrect={handleQuizCorrect}
          />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
