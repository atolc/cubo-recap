"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import EcashFlow from "@/components/recap-kit/EcashFlow";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "3-how-bitcoin";
const SECTIONS = ["virtualization", "cryptography", "ecash", "utxo", "resources"];

function getNav(idx: number, t: (k: string) => string) {
  const prev = idx > 0 ? { title: t(`mc3.card.${SECTIONS[idx - 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx - 1]}` } : null;
  const next = idx < SECTIONS.length - 1 ? { title: t(`mc3.card.${SECTIONS[idx + 1]}.title`), href: `/recaps/${SLUG}/${SECTIONS[idx + 1]}` } : null;
  return { prevSection: prev, nextSection: next };
}

export default function EcashPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav(2, t);

  useEffect(() => {
    if (getRecapProgress(SLUG)?.completedSections?.includes("ecash")) setCompleted(true);
  }, []);

  const handleComplete = useCallback(() => {
    markSectionComplete(SLUG, "ecash");
    setCompleted(true);
  }, []);

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc3.cypherpunk.title")}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc3.cypherpunk.desc")}</p>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-2">{t("mc3.ecash.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("mc3.ecash.desc")}</p>
        </div>
        <EcashFlow onComplete={handleComplete} labels={{
          title: t("mc3.ecash.flow.title"),
          step0: t("mc3.ecash.flow.step0"),
          step0Desc: t("mc3.ecash.flow.step0.desc"),
          step1: t("mc3.ecash.flow.step1"),
          step1Desc: t("mc3.ecash.flow.step1.desc"),
          step2: t("mc3.ecash.flow.step2"),
          step2Desc: t("mc3.ecash.flow.step2.desc"),
          step3: t("mc3.ecash.flow.step3"),
          step3Desc: t("mc3.ecash.flow.step3.desc"),
          step4: t("mc3.ecash.flow.step4"),
          step4Desc: t("mc3.ecash.flow.step4.desc"),
          step5: t("mc3.ecash.flow.step5"),
          step5Desc: t("mc3.ecash.flow.step5.desc"),
          nextStep: t("mc3.ecash.flow.next"),
          reset: t("mc3.ecash.flow.reset"),
          doubleSpendAlert: t("mc3.ecash.flow.doubleSpend"),
          centralPointFailure: t("mc3.ecash.flow.centralPoint"),
        }} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard front={t("mc3.fc.ecash.front")} back={t("mc3.fc.ecash.back")} />
          <FlashCard front={t("mc3.fc.doublespend.front")} back={t("mc3.fc.doublespend.back")} />
        </div>
        <MiniQuiz
          question={t("mc3.quiz3.q")}
          options={[
            { label: "Los bancos lo adoptaron masivamente.", value: "a" },
            { label: "Dependía de un emisor centralizado, un punto único de fallo.", value: "b" },
            { label: "La criptografía era demasiado débil.", value: "c" },
            { label: "Los usuarios preferían efectivo.", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc3.quiz3.a")}
          onCorrect={handleComplete}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc3.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
