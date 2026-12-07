"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "3-how-bitcoin";
const SECTIONS = ["virtualization", "cryptography", "ecash", "utxo", "resources"];

function getNav(idx: number, t: (k: string) => string) {
  const prev = idx > 0 ? { title: t(`mc3.card.${SECTIONS[idx - 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx - 1]}` } : null;
  const next = idx < SECTIONS.length - 1 ? { title: t(`mc3.card.${SECTIONS[idx + 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx + 1]}` } : null;
  return { prevSection: prev, nextSection: next };
}

export default function VirtualizationPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav(0, t);

  useEffect(() => {
    if (getRecapProgress(SLUG)?.completedSections?.includes("virtualization")) setCompleted(true);
  }, []);

  const handleCorrect = () => {
    markSectionComplete(SLUG, "virtualization");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc3.virtual.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc3.virtual.desc")}</p>
        </div>
        <ConceptMap
          nodes={[
            { id: "collect", label: t("mc3.devirtual.step3"), x: 100, y: 50, description: t("mc3.devirtual.step3.desc") },
            { id: "coins", label: "Coins", x: 250, y: 120, description: "" },
            { id: "notes", label: "Banknotes", x: 400, y: 190, description: "" },
            { id: "digital", label: "Digital Credit", x: 550, y: 260, description: "" },
          ]}
          edges={[
            { from: "collect", to: "coins", label: "" },
            { from: "coins", to: "notes", label: "" },
            { from: "notes", to: "digital", label: "" },
          ]}
          height={320}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard front={t("mc3.fc.virtualization.front")} back={t("mc3.fc.virtualization.back")} />
          <FlashCard front={t("mc3.fc.devirtualization.front")} back={t("mc3.fc.devirtualization.back")} />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">{t("mc3.privacy.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("mc3.privacy.desc")}</p>
        </div>
        <MiniQuiz
          question={t("mc3.quiz1.q")}
          options={[
            { label: "Permite censura, confiscación, vigilancia y exclusión financiera.", value: "a" },
            { label: "Reduce la velocidad de las transacciones.", value: "b" },
            { label: "Aumenta la privacidad automáticamente.", value: "c" },
            { label: "Ninguno.", value: "d" },
          ]}
          correctValue="a"
          explanation={t("mc3.quiz1.a")}
          onCorrect={handleCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
