"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CrusoeSimulator from "@/components/recap-kit/CrusoeSimulator";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "1-why-bitcoin";
const SECTION_ORDER = ["store-of-value", "medium-of-exchange", "unit-of-account", "system-of-control", "synthesis"];

export default function StoreOfValuePage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("store-of-value")) setCompleted(true);
  }, []);

  const handleQuizCorrect = useCallback(() => {
    markSectionComplete(SLUG, "store-of-value");
    setCompleted(true);
  }, []);

  const handleCrusoeComplete = useCallback(() => {
    markSectionComplete(SLUG, "store-of-value");
    setCompleted(true);
  }, []);

  const currentIdx = SECTION_ORDER.indexOf("store-of-value");
  const nextSlug = SECTION_ORDER[currentIdx + 1];
  const prevSection = null;
  const nextSection = nextSlug
    ? { title: t(`mc1.card.${nextSlug}.title`), href: `/recaps/${SLUG}/${nextSlug}` }
    : null;

  return (
    <div className="space-y-12">
      <SectionNav
        recapTitle={t("mc1.title")}
        recapSlug={SLUG}
        prevSection={null}
        nextSection={nextSection}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
              1
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              {t("mc1.sov.title")}
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("mc1.sov.desc")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard
            front={t("mc1.fc.pref_temp.front")}
            back={t("mc1.fc.pref_temp.back")}
          />
          <FlashCard
            front={t("mc1.fc.sum_game.front")}
            back={t("mc1.fc.sum_game.back")}
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">
            {t("mc1.crusoe.title")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">
            {t("mc1.crusoe.desc")}
          </p>
          <CrusoeSimulator onComplete={handleCrusoeComplete} />
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-foreground">{t("mc1.crusoe.lesson_title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {t("mc1.crusoe.lesson")}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">
            {t("mc1.scarcity.title")}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">
            {t("mc1.scarcity.desc")}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <FlashCard
              front={t("mc1.fc.water_diamond.front")}
              back={t("mc1.fc.water_diamond.back")}
            />
            <FlashCard
              front={t("mc1.fc.stock_flow.front")}
              back={t("mc1.fc.stock_flow.back")}
            />
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-amber-500">{t("mc1.cantillon.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {t("mc1.cantillon.desc")}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-4">
            {t("mc1.checkpoint.sov")}
          </h2>
          <MiniQuiz
            question={t("mc1.quiz1.q")}
            options={[
              { label: t("mc1.quiz1.a.a"), value: "a" },
              { label: t("mc1.quiz1.a.b"), value: "b" },
              { label: t("mc1.quiz1.a.c"), value: "c" },
              { label: t("mc1.quiz1.a.d"), value: "d" },
            ]}
            correctValue="c"
            explanation={t("mc1.quiz1.explanation")}
            onCorrect={handleQuizCorrect}
          />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav
        recapTitle={t("mc1.title")}
        recapSlug={SLUG}
        prevSection={null}
        nextSection={nextSection}
      />
    </div>
  );
}
