"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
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

export default function MempoolPhasesPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("phases", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("phases")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "phases");
    setCompleted(true);
  };

  const phases = [
    { phase: "1", name: t("mc2.phase1"), desc: t("mc2.phase1.desc") },
    { phase: "2", name: t("mc2.phase2"), desc: t("mc2.phase2.desc") },
    { phase: "3", name: t("mc2.phase3"), desc: t("mc2.phase3.desc") },
    { phase: "4", name: t("mc2.phase4"), desc: t("mc2.phase4.desc") },
  ];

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
          <h1 className="text-2xl font-bold tracking-tight">{t("mc2.phases.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc2.phases.desc")}</p>
        </div>

        <div className="space-y-3">
          {phases.map((item, i) => (
            <motion.div
              key={item.phase}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-foreground">
                {item.phase}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-4">Checkpoint: Block Space</h2>
          <MiniQuiz
            question={t("mc2.quiz1.q")}
            options={[
              { label: "Mempool mines its own blocks with proprietary hardware", value: "a" },
              { label: t("mc2.quiz1.opt_b"), value: "b" },
              { label: "Mempool replaces the Bitcoin fee market entirely", value: "c" },
              { label: "Users send transactions directly to mining pools", value: "d" },
            ]}
            correctValue="b"
            explanation={t("mc2.quiz1.a")}
            onCorrect={handleQuizCorrect}
          />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
