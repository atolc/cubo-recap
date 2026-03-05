"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Server, Globe, GraduationCap } from "lucide-react";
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

export default function MempoolElSalvadorPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("elsalvador", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("elsalvador")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "elsalvador");
    setCompleted(true);
  };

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
          <h1 className="text-2xl font-bold tracking-tight">{t("mc2.elsalvador.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc2.elsalvador.desc")}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
            <Server className="h-4 w-4 text-cyan-500 mb-2" />
            <p className="text-xs font-semibold text-foreground">Data Trust Center</p>
            <p className="mt-1 text-[10px] text-muted-foreground">7th global Mempool site</p>
          </div>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
            <Globe className="h-4 w-4 text-cyan-500 mb-2" />
            <p className="text-xs font-semibold text-foreground">Mempool Holdings</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Legal entity in El Salvador</p>
          </div>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
            <GraduationCap className="h-4 w-4 text-cyan-500 mb-2" />
            <p className="text-xs font-semibold text-foreground">CUBO+ Graduates</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Hiring & certificate integration</p>
          </div>
        </div>

        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">bitcoin.gov</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Custom Mempool instance for tracking El Salvador&apos;s national Bitcoin holdings and treasury transparency.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-4">Checkpoint: Future of Fees</h2>
          <MiniQuiz
            question={t("mc2.quiz2.q")}
            options={[
              { label: "Nothing changes, Bitcoin will always have cheap transactions", value: "a" },
              { label: t("mc2.quiz2.opt_b"), value: "b" },
              { label: "Miners will work for free to support the network", value: "c" },
              { label: "A central authority will set transaction fees", value: "d" },
            ]}
            correctValue="b"
            explanation={t("mc2.quiz2.a")}
            onCorrect={handleQuizCorrect}
          />
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>

      <SectionNav recapTitle={t("mc2.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
