"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "3-how-bitcoin";
const SECTIONS = ["virtualization", "cryptography", "ecash", "utxo", "resources"];

function getNav(idx: number, t: (k: string) => string) {
  const prev = idx > 0 ? { title: t(`mc3.card.${SECTIONS[idx - 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx - 1]}` } : null;
  const next = idx < SECTIONS.length - 1 ? { title: t(`mc3.card.${SECTIONS[idx + 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx + 1]}` } : null;
  return { prevSection: prev, nextSection: next };
}

export default function UtxoPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav(3, t);

  useEffect(() => {
    if (getRecapProgress(SLUG)?.completedSections?.includes("utxo")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "utxo");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc3.utxo.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc3.utxo.desc")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
            <p className="text-xs font-semibold text-foreground">{t("mc3.utxo.accounts")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("mc3.utxo.accounts.desc")}</p>
          </div>
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
            <p className="text-xs font-semibold text-primary">{t("mc3.utxo.bills")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("mc3.utxo.bills.desc")}</p>
          </div>
        </div>
        <FlashCard front={t("mc3.fc.utxo.front")} back={t("mc3.fc.utxo.back")} />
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
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
