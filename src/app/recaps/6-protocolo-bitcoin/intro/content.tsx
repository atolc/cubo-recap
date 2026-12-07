"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "6-protocolo-bitcoin";
const SECTION_ORDER = ["intro", "file-map", "transactions", "merkle-tree", "consensus", "network", "contribuir", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc6.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc6.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function IntroPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("intro", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("intro")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "intro");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc6.intro.title")}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.intro.desc")}</p>
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground mb-1">Esquema</p>
          <p className="text-xs text-muted-foreground">{t("mc6.intro.outline")}</p>
        </div>
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.source.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.source.desc")}</p>
        <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
          <p className="text-xs italic text-muted-foreground">{t("mc6.source.principle")}</p>
        </div>
        <FlashCard front={t("mc6.fc.source.front")} back={t("mc6.fc.source.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.core.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.core.desc")}</p>
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.bips.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.bips.desc")}</p>
        <FlashCard front={t("mc6.fc.bips.front")} back={t("mc6.fc.bips.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.review.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.review.desc")}</p>
        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc6.quiz1.q")}
          options={[
            { label: "Abrir PRs con codigo nuevo inmediatamente", value: "a" },
            { label: "Revisar las pull requests de otros primero", value: "b" },
            { label: "Leer toda la documentacion antes de hacer nada", value: "c" },
            { label: "Forkear Bitcoin Core y hacer cambios localmente", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc6.quiz1.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
