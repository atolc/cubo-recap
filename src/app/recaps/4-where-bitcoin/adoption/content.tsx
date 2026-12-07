"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "4-where-bitcoin";
const SECTION_ORDER = ["timechain", "mining", "scalability", "lightning", "adoption", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc4.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc4.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function AdoptionPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("adoption", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("adoption")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "adoption");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc4.card.adoption.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <TrendingUp className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.volatility.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.volatility.desc")}</p>
          <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-primary">{t("mc4.powerlaw.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.powerlaw.desc")}</p>
            <p className="mt-2 text-xs text-destructive/80 italic">{t("mc4.powerlaw.warning")}</p>
          </div>
          <div className="space-y-2 mt-4">
            <p className="text-xs font-semibold text-foreground">{t("mc4.cycles.title")}</p>
            {[
              { name: t("mc4.cycles.demand"), desc: t("mc4.cycles.demand.desc"), color: "border-primary/20 bg-primary/5 text-primary" },
              { name: t("mc4.cycles.inflation"), desc: t("mc4.cycles.inflation.desc"), color: "border-amber-500/20 bg-amber-500/5 text-amber-500" },
              { name: t("mc4.cycles.fouryear"), desc: t("mc4.cycles.fouryear.desc"), color: "border-cyan-500/20 bg-cyan-500/5 text-cyan-500" },
            ].map((factor) => (
              <div key={factor.name} className={`rounded-lg border px-4 py-3 ${factor.color}`}>
                <p className="text-xs font-semibold">{factor.name}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{factor.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-foreground">{t("mc4.gresham.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.gresham.desc")}</p>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-destructive">{t("mc4.tether.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.tether.desc")}</p>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-destructive">{t("mc4.tether.risk")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.tether.risk.desc")}</p>
          </div>
          <div className="grid gap-4 mt-4 sm:grid-cols-3">
            <FlashCard
              front={t("mc4.fc.powerlaw.front")}
              back={t("mc4.fc.powerlaw.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc4.fc.gresham.front")}
              back={t("mc4.fc.gresham.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc4.fc.lightning.front")}
              back={t("mc4.fc.lightning.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc4.quiz5.q")}
          options={[
            { label: "People prefer to hold Bitcoin when it appreciates", value: "a" },
            { label: "Gresham's Law: bad money drives out good. People spend fiat first and hoard Bitcoin", value: "b" },
            { label: "Stablecoins solve the volatility problem", value: "c" },
            { label: "Merchants refuse to accept Bitcoin", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc4.quiz5.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
