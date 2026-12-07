"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "7-internet-infrastructure";
const SECTION_ORDER = ["origins", "fundamentals", "bgp", "security", "implementation", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc7.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc7.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function OriginsPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("origins", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("origins")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "origins");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc7.card.origins.title")}</h1>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.intro.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.intro.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground mb-1">Esquema</p>
            <p className="text-xs text-muted-foreground">{t("mc7.intro.outline")}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
              <Globe className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc7.why.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.why.desc")}</p>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc7.why.examples")}</p>
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 mt-3">
            <p className="text-xs italic text-muted-foreground">{t("mc7.why.decentralized")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.arpanet.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.arpanet.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground mb-1">Hitos</p>
            <p className="text-xs text-muted-foreground">{t("mc7.arpanet.milestones")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">Circuitos vs. Paquetes</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <FlashCard
              front={t("mc7.fc.circuit.front")}
              back={t("mc7.fc.circuit.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc7.fc.packet.front")}
              back={t("mc7.fc.packet.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
          </div>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 mt-4">
            <p className="text-xs italic text-muted-foreground">{t("mc7.packet.nuclear")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.cables.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.cables.desc")}</p>
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Cable submarino</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.cables.capacity").split(". ")[0]}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Satélite</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.cables.capacity").split(". ")[1]}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.starlink.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.starlink.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">Blockstream Satellite</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("mc7.starlink.blockstream")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc7.quiz1.q")}
          options={[
            { label: "Porque los paquetes son más baratos de transmitir", value: "a" },
            { label: "Para sobrevivir a ataques: paquetes pueden reenrutarse alrededor de la destrucción", value: "b" },
            { label: "Porque los circuitos no existían en los años 70", value: "c" },
            { label: "Porque los satélites solo soportan paquetes", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc7.quiz1.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
