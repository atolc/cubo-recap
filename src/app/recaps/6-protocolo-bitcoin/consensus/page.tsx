"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Blocks } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import MerkleTreeDemo from "@/components/recap-kit/MerkleTreeDemo";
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

export default function ConsensusPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("consensus", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("consensus")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "consensus");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc6.blocks.title")}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.blocks.desc")}</p>
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.merkle.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.merkle.desc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.merkle.how")}</p>
        <Link href="/recaps/6-protocolo-bitcoin/merkle-tree" className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors">
          <Blocks className="h-3.5 w-3.5" />
          {t("mc6.subpage.merkle")}
        </Link>
        <MerkleTreeDemo
          labels={{
            title: t("mc6.merkle.demo.title"),
            documents: t("mc6.merkle.demo.documents"),
            hashOf: t("mc6.merkle.demo.hashOf"),
            merkleRoot: t("mc6.merkle.demo.merkleRoot"),
            rootExplanation: t("mc6.merkle.demo.rootExplanation"),
            proofTitle: t("mc6.merkle.demo.proofTitle"),
            proofExplanation: t("mc6.merkle.demo.proofExplanation"),
            chainTitle: t("mc6.merkle.demo.chainTitle"),
            chainExplanation: t("mc6.merkle.demo.chainExplanation"),
            tapDoc: t("mc6.merkle.demo.tapDoc"),
          }}
        />
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.pow.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.pow.desc")}</p>
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.validation.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.validation.desc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.validation.order")}</p>
        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.utxo.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.utxo.desc")}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard front={t("mc6.fc.merkle.front")} back={t("mc6.fc.merkle.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
          <FlashCard front={t("mc6.fc.chainstate.front")} back={t("mc6.fc.chainstate.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        </div>
        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc6.quiz3.q")}
          options={[
            { label: "CheckBlock es mas rapido que ConnectBlock", value: "a" },
            { label: "CheckBlock no requiere contexto; si falla evitas el trabajo pesado de ConnectBlock", value: "b" },
            { label: "Porque Satoshi lo diseno asi", value: "c" },
            { label: "ConnectBlock se ejecuta en paralelo", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc6.quiz3.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
