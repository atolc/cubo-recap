"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "8-lightning-protocol";
const SECTION_ORDER = ["scalability", "channels", "routing", "liquidity", "advanced", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc8.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc8.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function LiquidityPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("liquidity", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("liquidity")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "liquidity");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc8.card.liquidity.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Layers className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc8.liquidity.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.liquidity.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.liquidity.gossip")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.submarine.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.submarine.desc")}</p>
          <FlashCard
            front={t("mc8.fc.submarine.front")}
            back={t("mc8.fc.submarine.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.splicing.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.splicing.desc")}</p>
          <FlashCard
            front={t("mc8.fc.splicing.front")}
            back={t("mc8.fc.splicing.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc8.quiz5.q")}
          options={[
            { label: "Permite enviar más rápido", value: "a" },
            { label: "Restaurar liquidez de entrada: mueves fondos al otro lado del canal; recibes sats onchain", value: "b" },
            { label: "Reduce las comisiones de Lightning", value: "c" },
            { label: "Abre canales automáticamente", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc8.quiz5.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
