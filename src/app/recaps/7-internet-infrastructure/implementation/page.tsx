"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import AccordionQA from "@/components/recap-kit/AccordionQA";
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

export default function ImplementationPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("implementation", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("implementation")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "implementation");
    setCompleted(true);
  };

  const qaItems = [
    { question: t("mc7.qa.satoshi.q"), answer: t("mc7.qa.satoshi.a") },
    { question: t("mc7.qa.bgp.q"), answer: t("mc7.qa.bgp.a") },
    { question: t("mc7.qa.ipv6.q"), answer: t("mc7.qa.ipv6.a") },
    { question: t("mc7.qa.lightning.q"), answer: t("mc7.qa.lightning.a") },
  ];

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc7.card.implementation.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
              <BookOpen className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc7.selfhost.title")}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Home Lab</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.selfhost.homelab")}</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs font-semibold">Data Center</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.selfhost.datacenter")}</p>
            </div>
          </div>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">Pasos</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("mc7.selfhost.steps")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.anycast.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.anycast.desc")}</p>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc7.anycast.uses")}</p>
          </div>
          <FlashCard
            front={t("mc7.fc.anycast.front")}
            back={t("mc7.fc.anycast.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.qa.title")}</h2>
          <AccordionQA items={qaItems} />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc7.quiz5.q")}
          options={[
            { label: "Permite usar una sola IP en todo el mundo", value: "a" },
            { label: "Mismo bloque en múltiples ubicaciones: tráfico al más cercano, resiliencia, absorción DDoS", value: "b" },
            { label: "Es más barato que Unicast", value: "c" },
            { label: "Solo funciona con IPv6", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc7.quiz5.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
