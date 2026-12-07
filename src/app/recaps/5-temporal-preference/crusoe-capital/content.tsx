"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scale } from "lucide-react";
import { useI18n } from "@/lib/i18n";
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

export default function CrusoeCapitalPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("crusoe-capital", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("crusoe-capital")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "crusoe-capital");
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
        <h1 className="text-2xl font-bold tracking-tight">🏝️ {t("mc5.crusoe.title")}</h1>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.crusoe.desc")}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
            <p className="text-sm mb-1">🤲</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{t("mc5.crusoe.hands")}</p>
          </div>
          <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
            <p className="text-sm mb-1">🪢</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{t("mc5.crusoe.net")}</p>
          </div>
        </div>

        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs font-semibold text-amber-500">🐟 → 💰</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.crusoe.capital")}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-foreground">{t("mc5.production.title")}</p>
          {[
            { label: t("mc5.production.work"), icon: "⚒️" },
            { label: t("mc5.production.wait"), icon: "⏳" },
            { label: t("mc5.production.foresight"), icon: "🔭" },
            { label: t("mc5.production.utility"), icon: "📈" },
          ].map((item) => (
            <div key={item.icon} className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {item.icon} {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 text-sm font-bold">
            <Scale className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight">{t("mc5.capital.title")}</h2>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.capital.desc")}</p>

        <FlashCard
          front={t("mc5.fc.capital.front")}
          back={t("mc5.fc.capital.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Time Preference</h3>
        <MiniQuiz
          question={t("mc5.quiz2.q")}
          options={[
            { label: "Because banks set it that way", value: "a" },
            {
              label: "Because humans are mortal and time is the scarcest resource — nobody wants to postpone satisfaction indefinitely",
              value: "b",
            },
            { label: "Because inflation makes money worth less over time", value: "c" },
            { label: "It's not always positive, some people prefer waiting", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc5.quiz2.a")}
          onCorrect={handleQuizCorrect}
        />

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
