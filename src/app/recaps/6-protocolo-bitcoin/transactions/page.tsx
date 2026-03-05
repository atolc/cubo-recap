"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { GitBranch } from "lucide-react";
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

export default function TransactionsPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("transactions", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("transactions")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "transactions");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc6.docs.title")}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.docs.desc")}</p>
        <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 px-4 py-3 font-mono text-xs">{t("mc6.docs.path")}</div>

        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.entry.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.entry.desc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.entry.chainparams")}</p>
        <Link
          href="/recaps/6-protocolo-bitcoin/file-map"
          className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors"
        >
          <GitBranch className="h-3.5 w-3.5" />
          {t("mc6.subpage.filemap")}
        </Link>

        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.tx.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.tx.desc")}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard front={t("mc6.fc.ctxin.front")} back={t("mc6.fc.ctxin.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
          <FlashCard front={t("mc6.fc.init.front")} back={t("mc6.fc.init.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        </div>

        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.tx.script")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.serialization.title")}: {t("mc6.serialization.desc")}</p>
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
          <p className="text-xs font-semibold text-destructive">EvalScript en interpreter.cpp: tocar este codigo puede crear un hard fork.</p>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc6.quiz2.q")}
          options={[
            { label: "Porque es codigo legacy que nadie entiende", value: "a" },
            { label: "Porque evalua scripts; un bug puede causar hard fork o vulnerabilidades", value: "b" },
            { label: "Porque esta escrito en C antiguo", value: "c" },
            { label: "Porque es el archivo mas largo del proyecto", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc6.quiz2.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
