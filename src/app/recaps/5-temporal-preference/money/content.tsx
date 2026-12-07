"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Landmark } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "5-temporal-preference";
const SECTION_ORDER = ["praxeology", "time-preference", "crusoe-capital", "money", "taxes", "civilization", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t(`mc5.card.${prevSlug}.title`), href: `/recaps/${SLUG}/${prevSlug}` } : null,
    nextSection: nextSlug ? { title: t(`mc5.card.${nextSlug}.title`), href: `/recaps/${SLUG}/${nextSlug}` } : null,
  };
}

export default function MoneyPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("money", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("money")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "money");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
            <Landmark className="h-4 w-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc5.money.title")}</h1>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.money.desc")}</p>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground">{t("mc5.money.problems.title")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
            <p className="text-xs leading-relaxed text-muted-foreground">1. {t("mc5.money.problems.coincidence")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
            <p className="text-xs leading-relaxed text-muted-foreground">2. {t("mc5.money.problems.calculation")}</p>
          </div>
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-xs font-semibold text-primary mb-2">{t("mc5.properties.title")}</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              t("mc5.properties.durability"),
              t("mc5.properties.portability"),
              t("mc5.properties.divisibility"),
              t("mc5.properties.uniformity"),
              t("mc5.properties.scarcity"),
              t("mc5.properties.acceptance"),
            ].map((prop, i) => (
              <div
                key={prop}
                className={cn(
                  "rounded-md border px-2.5 py-1.5 text-center text-[10px] font-semibold",
                  i < 5 ? "border-green-500/20 bg-green-500/5 text-green-500" : "border-amber-500/20 bg-amber-500/5 text-amber-500"
                )}
              >
                {i < 5 ? "✓" : "⏳"} {prop}
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground italic">{t("mc5.properties.note")}</p>
        </div>

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">{t("mc5.prices.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.prices.desc")}</p>
        </div>

        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
          <p className="text-xs font-semibold text-destructive">{t("mc5.socialism.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.socialism.desc")}</p>
        </div>

        <FlashCard
          front={t("mc5.fc.money.front")}
          back={t("mc5.fc.money.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Money</h3>
        <MiniQuiz
          question={t("mc5.quiz3.q")}
          options={[
            { label: "Because people are lazy under socialism", value: "a" },
            { label: "Because it lacks price signals - the central planner cannot know what to produce", value: "b" },
            { label: "Because socialism does not use money", value: "c" },
            { label: "Because there are no entrepreneurs in socialism", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc5.quiz3.a")}
          onCorrect={handleQuizCorrect}
        />

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
