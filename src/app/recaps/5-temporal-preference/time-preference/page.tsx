"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Flame, Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import TimePreferenceSlider from "@/components/recap-kit/TimePreferenceSlider";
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

export default function TimePreferencePage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("time-preference", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("time-preference")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "time-preference");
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
            <Clock className="h-4 w-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc5.tp.title")}</h1>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.tp.desc")}</p>
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs leading-relaxed text-muted-foreground italic">{t("mc5.tp.formal")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            {t("mc5.time.title")}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.time.desc")}</p>
          <div className="space-y-2">
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-2.5">
              <p className="text-xs leading-relaxed text-muted-foreground">{t("mc5.time.mortality")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
              <p className="text-xs leading-relaxed text-muted-foreground italic">{t("mc5.time.immortal")}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 space-y-2">
          <p className="text-xs font-semibold text-primary">{t("mc5.prax.time.title")}</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: t("mc5.prax.time.past"), icon: "←" },
              { label: t("mc5.prax.time.present"), icon: "●" },
              { label: t("mc5.prax.time.future"), icon: "→" },
            ].map((item) => (
              <div key={item.icon} className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-2 text-center">
                <p className="text-sm mb-0.5">{item.icon}</p>
                <p className="text-[10px] text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">{t("mc5.prax.time.extended")}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Flame className="h-3.5 w-3.5 text-destructive" />
              <p className="text-xs font-semibold text-destructive">{t("mc5.highlow.high")}</p>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{t("mc5.highlow.high.desc")}</p>
          </div>
          <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Heart className="h-3.5 w-3.5 text-green-500" />
              <p className="text-xs font-semibold text-green-500">{t("mc5.highlow.low")}</p>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{t("mc5.highlow.low.desc")}</p>
          </div>
        </div>

        <TimePreferenceSlider
          labels={{
            title: t("mc5.tp.slider.title"),
            high: t("mc5.tp.slider.high"),
            low: t("mc5.tp.slider.low"),
            highDesc: t("mc5.tp.slider.highDesc"),
            lowDesc: t("mc5.tp.slider.lowDesc"),
            level: t("mc5.tp.slider.level"),
            fear: t("mc5.tp.slider.fear"),
            love: t("mc5.tp.slider.love"),
            horizon: t("mc5.tp.slider.horizon"),
            horizonShort: t("mc5.tp.slider.horizonShort"),
            horizonLong: t("mc5.tp.slider.horizonLong"),
            savings: t("mc5.tp.slider.savings"),
            savingsLow: t("mc5.tp.slider.savingsLow"),
            savingsHigh: t("mc5.tp.slider.savingsHigh"),
            production: t("mc5.tp.slider.production"),
            productionSimple: t("mc5.tp.slider.productionSimple"),
            productionComplex: t("mc5.tp.slider.productionComplex"),
          }}
        />

        <FlashCard
          front={t("mc5.fc.tp.front")}
          back={t("mc5.fc.tp.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs font-semibold text-amber-500">🍬 {t("mc5.marshmallow.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.marshmallow.desc")}</p>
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

      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
