"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import AccordionQA from "@/components/recap-kit/AccordionQA";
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

export default function AdvancedPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("advanced", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("advanced")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "advanced");
    setCompleted(true);
  };

  const qaItems = [{ question: t("mc8.qa.agent.q"), answer: t("mc8.qa.agent.a") }];

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc8.card.advanced.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Layers className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc8.ux.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.ux.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.ux.challenges")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.arc.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.arc.desc")}</p>
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 mt-3">
            <p className="text-xs italic text-muted-foreground">{t("mc8.arc.future")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.taproot.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.taproot.desc")}</p>
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Ley de Gresham</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.taproot.gresham")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Unidad de cuenta</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.taproot.unit")}</p>
            </div>
          </div>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{t("mc8.taproot.v07")}</p>
          </div>
          <FlashCard
            front={t("mc8.fc.taproot.front")}
            back={t("mc8.fc.taproot.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.l402.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.l402.desc")}</p>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.l402.advantages")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.l402.x42")}</p>
          </div>
          <FlashCard
            front={t("mc8.fc.l402.front")}
            back={t("mc8.fc.l402.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.qa.title")}</h2>
          <AccordionQA items={qaItems} />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc8.quiz4.q")}
          options={[
            { label: "Porque las stablecoins son más populares que Bitcoin", value: "a" },
            { label: "Ley de Gresham: permite gastar la unidad de menor valor. Bob recibe unidad estable", value: "b" },
            { label: "Porque reduce la volatilidad de Bitcoin", value: "c" },
            { label: "Porque las stablecoins no requieren canales", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc8.quiz4.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
