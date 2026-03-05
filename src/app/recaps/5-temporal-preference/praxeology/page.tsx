"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "5-temporal-preference";
const SECTION_ORDER = ["praxeology", "time-preference", "crusoe-capital", "money", "taxes", "civilization", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc5.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc5.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function PraxeologyPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("praxeology", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("praxeology")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "praxeology");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
            <Brain className="h-4 w-4" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t("mc5.praxeology.title")}</h1>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.praxeology.desc")}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
            <p className="text-xs font-semibold text-foreground">A Posteriori</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("mc5.empirical.desc")}</p>
          </div>
          <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
            <p className="text-xs font-semibold text-primary">A Priori</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("mc5.praxeology.desc")}</p>
          </div>
        </div>
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
          <p className="text-xs font-semibold text-destructive">{t("mc5.whynot.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.whynot.desc")}</p>
        </div>
        <FlashCard front={t("mc5.fc.praxeology.front")} back={t("mc5.fc.praxeology.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        <h3 className="text-lg font-semibold tracking-tight">{t("mc5.axiom1.title")}</h3>
        <div className="space-y-2">
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="text-xs font-semibold text-amber-500">Axiom #1</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.axiom1.desc")}</p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="text-xs font-semibold text-amber-500">Axiom #2</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.axiom2.desc")}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
            <BookOpen className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight">{t("mc5.action.title")}</h2>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc5.action.desc")}</p>
        <div className="space-y-2">
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
            <p className="text-xs leading-relaxed text-muted-foreground">{t("mc5.action.rational")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
            <p className="text-xs leading-relaxed text-muted-foreground">{t("mc5.action.inaction")}</p>
          </div>
        </div>
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
          <p className="text-xs font-semibold text-primary">{t("mc5.values.title")}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc5.values.desc")}</p>
        </div>
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
          <p className="text-xs leading-relaxed text-muted-foreground italic">{t("mc5.values.politician")}</p>
        </div>
        <FlashCard front={t("mc5.fc.action.front")} back={t("mc5.fc.action.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        <FlashCard front={t("mc5.fc.ordinal.front")} back={t("mc5.fc.ordinal.back")} frontLabel={t("flashcard.concept")} backLabel={t("flashcard.definition")} />
        <ConceptMap
          nodes={[
            { id: "action", label: "Human Action", x: 300, y: 30, description: "Purposeful behavior" },
            { id: "unease", label: "Uneasiness", x: 80, y: 30, description: "Motivates all action" },
            { id: "values", label: "Value Hierarchy", x: 530, y: 30, description: "Ordinal, not cardinal" },
            { id: "rational", label: "Rational", x: 190, y: 110, description: "Purposeful" },
            { id: "inaction", label: "Inaction", x: 420, y: 110, description: "Choosing not to act" },
            { id: "revealed", label: "Revealed Preferences", x: 300, y: 110, description: "Actions, not words" },
          ]}
          edges={[
            { from: "unease", to: "action", label: "drives" },
            { from: "action", to: "values", label: "reveals" },
            { from: "action", to: "rational" },
            { from: "action", to: "inaction" },
            { from: "values", to: "revealed" },
          ]}
          height={160}
        />
        <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Praxeology</h3>
        <MiniQuiz
          question={t("mc5.quiz1.q")}
          options={[
            { label: "Because economists decided it should be", value: "a" },
            { label: "Because human action is purposeful and free, axioms are logically irrefutable", value: "b" },
            { label: "Because it uses statistical methods", value: "c" },
            { label: "Because it was invented before empirical science", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc5.quiz1.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc5.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
