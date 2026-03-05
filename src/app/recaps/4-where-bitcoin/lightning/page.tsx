"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import LightningRouteDemo from "@/components/recap-kit/LightningRouteDemo";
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

export default function LightningPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("lightning", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("lightning")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "lightning");
    setCompleted(true);
  };

  const handleLightningComplete = () => {
    // LightningRouteDemo onComplete - section is completed when user finishes demo, but we use quiz for gamification
    if (!completed) {
      markSectionComplete(SLUG, "lightning");
      setCompleted(true);
    }
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc4.card.lightning.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Zap className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.lightning.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.lightning.desc")}</p>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-amber-500">{t("mc4.routing.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.routing.desc")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">{t("mc4.htlc.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.htlc.desc")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">{t("mc4.multipath.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.multipath.desc")}</p>
          </div>
          <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-purple-500">{t("mc4.lightning.privacy")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.lightning.privacy.desc")}</p>
          </div>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-cyan-500">{t("mc4.ptlc.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.ptlc.desc")}</p>
          </div>
          <FlashCard
            front={t("mc4.fc.lightning.front")}
            back={t("mc4.fc.lightning.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold tracking-tight mb-4">{t("mc4.lightning.demo.title")}</h3>
          <LightningRouteDemo
            labels={{
              title: t("mc4.lightning.demo.title"),
              step0: t("mc4.lightning.demo.step0"),
              step0Desc: t("mc4.lightning.demo.step0.desc"),
              step1: t("mc4.lightning.demo.step1"),
              step1Desc: t("mc4.lightning.demo.step1.desc"),
              step2: t("mc4.lightning.demo.step2"),
              step2Desc: t("mc4.lightning.demo.step2.desc"),
              step3: t("mc4.lightning.demo.step3"),
              step3Desc: t("mc4.lightning.demo.step3.desc"),
              step4: t("mc4.lightning.demo.step4"),
              step4Desc: t("mc4.lightning.demo.step4.desc"),
              step5: t("mc4.lightning.demo.step5"),
              step5Desc: t("mc4.lightning.demo.step5.desc"),
              nextStep: t("mc4.lightning.demo.next"),
              reset: t("mc4.lightning.demo.reset"),
              privacyNote: t("mc4.lightning.demo.privacy"),
            }}
            onComplete={handleLightningComplete}
          />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc4.quiz4.q")}
          options={[
            { label: "Lightning uses stronger encryption than on-chain", value: "a" },
            { label: "Each intermediary only sees direct neighbors, payments aren't on the public blockchain, and Blinded Paths hide the route", value: "b" },
            { label: "Lightning payments are anonymous because they use Tor", value: "c" },
            { label: "Lightning doesn't improve privacy at all", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc4.quiz4.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
