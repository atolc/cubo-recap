"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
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

export default function SecurityPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("security", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("security")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "security");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc7.card.security.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
              <Shield className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc7.trust.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.trust.desc")}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.incidents.title")}</h2>
          <div className="space-y-3">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Telecom Malaysia</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.malaysia")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Pakistan Telecom / YouTube</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.pakistan")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Facebook 2021</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.facebook")}</p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
              <p className="text-xs font-semibold">MyEtherWallet 2018</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.mew")}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.defenses.title")}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
              <p className="text-xs font-semibold">Max Prefix</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.maxprefix")}</p>
            </div>
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
              <p className="text-xs font-semibold">Route Objects</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.routeobjects")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Bogones</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.bogons")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">BCP 38</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.bcp38")}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.rpki.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.rpki.desc")}</p>
          <div className="grid gap-2 mt-4 sm:grid-cols-3">
            <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-2 text-center">
              <p className="text-xs font-semibold text-green-600 dark:text-green-400">Valid</p>
              <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[0]}</p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-2 text-center">
              <p className="text-xs font-semibold text-destructive">Invalid</p>
              <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[1]}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2 text-center">
              <p className="text-xs font-semibold">Unknown</p>
              <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[2]}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">{t("mc7.rpki.deployment")}</p>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{t("mc7.rpki.2026")}</p>
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">{t("mc7.rpki.stealthy")}</p>
          </div>
          <FlashCard
            front={t("mc7.fc.rpki.front")}
            back={t("mc7.fc.rpki.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.manrs.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.manrs.desc")}</p>
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 mt-3">
            <p className="text-xs italic text-muted-foreground">{t("mc7.conclusions.desc")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc7.quiz4.q")}
          options={[
            { label: "Encripta el tráfico BGP", value: "a" },
            { label: "Certifica qué ASN puede anunciar qué bloque; redes con ROV rechazan inválidos", value: "b" },
            { label: "Reemplaza BGP por un protocolo más seguro", value: "c" },
            { label: "Solo documenta las rutas sin verificar", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc7.quiz4.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
