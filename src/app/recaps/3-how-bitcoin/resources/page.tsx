"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, markRecapComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "3-how-bitcoin";
const SECTIONS = ["virtualization", "cryptography", "ecash", "utxo", "resources"];

function getNav(idx: number, t: (k: string) => string) {
  const prev = idx > 0 ? { title: t(`mc3.card.${SECTIONS[idx - 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx - 1]}` } : null;
  return { prevSection: prev, nextSection: null };
}

export default function ResourcesPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection } = getNav(4, t);

  useEffect(() => {
    if (getRecapProgress(SLUG)?.completedSections?.includes("resources")) setCompleted(true);
  }, []);

  const handleComplete = useCallback(() => {
    markSectionComplete(SLUG, "resources");
    markRecapComplete(SLUG);
    setCompleted(true);
  }, []);

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc3.resources.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc3.resources.desc")}</p>
        </div>
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
          <p className="text-xs font-semibold text-foreground">Nakamoto Institute</p>
          <p className="mt-1 text-xs text-muted-foreground">The Crypto Anarchist Manifesto, A Cypherpunk&apos;s Manifesto, Shelling Out, Bit Gold</p>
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
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
    </div>
  );
}
