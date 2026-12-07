"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Route } from "lucide-react";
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

export default function BgpPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("bgp", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("bgp")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "bgp");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc7.card.bgp.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
              <Route className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc7.bgp.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.bgp.desc")}</p>
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">RIB</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.bgp.rib")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">FIB</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.bgp.fib")}</p>
            </div>
          </div>
          <FlashCard
            front={t("mc7.fc.bgp.front")}
            back={t("mc7.fc.bgp.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.aspath.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.aspath.desc")}</p>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc7.aspath.rules")}</p>
          </div>
          <FlashCard
            front={t("mc7.fc.aspath.front")}
            back={t("mc7.fc.aspath.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Tráfico salida</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.traffic.egress")}</p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
              <p className="text-xs font-semibold text-foreground">Tráfico entrada</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.traffic.ingress")}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.economics.title")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <FlashCard
              front={t("mc7.fc.transit.front")}
              back={t("mc7.fc.transit.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc7.fc.peering.front")}
              back={t("mc7.fc.peering.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc7.quiz3.q")}
          options={[
            { label: "RIB es hardware, FIB es software", value: "a" },
            { label: "RIB tiene múltiples rutas; FIB tiene la mejor ruta para reenvío real", value: "b" },
            { label: "Son lo mismo en routers diferentes", value: "c" },
            { label: "RIB es para IPv4, FIB para IPv6", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc7.quiz3.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
