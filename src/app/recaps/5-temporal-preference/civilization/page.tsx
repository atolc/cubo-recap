"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Handshake, Swords } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import ConceptMap from "@/components/recap-kit/ConceptMap";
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

export default function CivilizationPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("civilization", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("civilization")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "civilization");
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
        <h2 className="text-lg font-semibold tracking-tight">₿ {t("mc5.bitcoin.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.bitcoin.desc")}</p>
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs leading-relaxed text-muted-foreground italic">&ldquo;{t("mc5.bitcoin.abstract")}&rdquo;</p>
        </div>

        <FlashCard
          front={t("mc5.fc.socialism.front")}
          back={t("mc5.fc.socialism.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 text-sm font-bold">
            <Handshake className="h-4 w-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc5.civilization.title")}</h1>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.civilization.desc")}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Swords className="h-3.5 w-3.5 text-destructive" />
              <p className="text-xs font-semibold text-destructive">{t("mc5.competition.title").split(" vs.")[0]}</p>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{t("mc5.competition.biological")}</p>
          </div>
          <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
            <div className="flex items-center gap-1.5 mb-1">
              <Handshake className="h-3.5 w-3.5 text-green-500" />
              <p className="text-xs font-semibold text-green-500">Catallactic</p>
            </div>
            <p className="text-[11px] leading-relaxed text-muted-foreground">{t("mc5.competition.catallactic")}</p>
          </div>
        </div>

        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-xs font-semibold text-primary">{t("mc5.freedom.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.freedom.desc")}</p>
        </div>

        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
          <p className="text-xs font-semibold text-destructive">{t("mc5.slavery.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.slavery.desc")}</p>
        </div>

        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs font-semibold text-amber-500">🇸🇻 {t("mc5.salvador.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.salvador.desc")}</p>
        </div>

        <FlashCard
          front={t("mc5.fc.civilization.front")}
          back={t("mc5.fc.civilization.back")}
          frontLabel={t("flashcard.concept")}
          backLabel={t("flashcard.definition")}
        />

        <ConceptMap
          nodes={[
            { id: "trade", label: "Voluntary Trade", x: 300, y: 25, description: "Civilization" },
            { id: "catallactic", label: "Catallactic", x: 120, y: 25, description: "Free market competition" },
            { id: "biological", label: "Biological", x: 480, y: 25, description: "Force & coercion" },
            { id: "freedom", label: "Freedom", x: 80, y: 100, description: "Sphere of choice" },
            { id: "coercion", label: "Coercion", x: 520, y: 100, description: "Taxes + inflation" },
            { id: "lowtp", label: "Low Time Pref", x: 200, y: 100, description: "Love, capital, beauty" },
            { id: "hightp", label: "High Time Pref", x: 400, y: 100, description: "Fear, consumption" },
          ]}
          edges={[
            { from: "catallactic", to: "trade", label: "enables" },
            { from: "trade", to: "biological", label: "vs." },
            { from: "catallactic", to: "freedom" },
            { from: "biological", to: "coercion" },
            { from: "freedom", to: "lowtp" },
            { from: "coercion", to: "hightp" },
          ]}
          height={150}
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
