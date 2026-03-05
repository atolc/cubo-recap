"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, markRecapComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "6-protocolo-bitcoin";
const SECTION_ORDER = ["intro", "file-map", "transactions", "merkle-tree", "consensus", "network", "contribuir", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  return {
    prevSection: prevSlug ? { title: t("mc6.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: null,
  };
}

export default function ResourcesPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection } = getNav("resources", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("resources")) setCompleted(true);
  }, []);

  const handleFinalSection = () => {
    markSectionComplete(SLUG, "resources");
    markRecapComplete(SLUG);
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc6.resources.title")}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.resources.desc")}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
            <p className="text-xs font-semibold">doc/productivity.md</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Guia de productividad</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
            <p className="text-xs font-semibold">doc/developer-notes.md</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Notas para desarrolladores</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
            <p className="text-xs font-semibold">Repositorio BIPs</p>
            <p className="mt-1 text-[10px] text-muted-foreground">github.com/bitcoin/bips</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
            <p className="text-xs font-semibold">Bitcoin Stack Exchange</p>
            <p className="mt-1 text-[10px] text-muted-foreground">bitcoin.stackexchange.com</p>
          </div>
        </div>
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
        {!completed && (
          <button
            onClick={handleFinalSection}
            className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            {t("recap.complete")}
          </button>
        )}
      </motion.div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
    </div>
  );
}
