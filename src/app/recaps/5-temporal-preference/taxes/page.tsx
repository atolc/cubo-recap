"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DollarSign } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import TaxGrowthDemo from "@/components/recap-kit/TaxGrowthDemo";
import FlashCard from "@/components/recap-kit/FlashCard";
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

export default function TaxesPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("taxes", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("taxes")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "taxes");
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
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 text-sm font-bold">
            <DollarSign className="h-4 w-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc5.tax.title")}</h1>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.tax.desc")}</p>

        <TaxGrowthDemo
          labels={{
            title: t("mc5.tax.demo.title"),
            taxRate: t("mc5.tax.demo.taxRate"),
            year: t("mc5.tax.demo.year"),
            trees: t("mc5.tax.demo.trees"),
            apples: t("mc5.tax.demo.apples"),
            freeMarket: t("mc5.tax.demo.freeMarket"),
            withTax: t("mc5.tax.demo.withTax"),
            lostGrowth: t("mc5.tax.demo.lostGrowth"),
            explanation: t("mc5.tax.demo.explanation"),
            reset: t("mc5.tax.demo.reset"),
            noTax: t("mc5.tax.demo.noTax"),
            lowTax: t("mc5.tax.demo.lowTax"),
            highTax: t("mc5.tax.demo.highTax"),
            confiscatory: t("mc5.tax.demo.confiscatory"),
          }}
        />

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">{t("mc5.interest.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.interest.desc")}</p>
        </div>

        <FlashCard
          front={t("mc5.fc.marshmallow.front")}
          back={t("mc5.fc.marshmallow.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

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
