"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scale, ShieldAlert } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import BathtubSlider from "@/components/recap-kit/BathtubSlider";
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

export default function ScalabilityPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("scalability", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("scalability")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "scalability");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc4.card.scalability.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.exclusion.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.exclusion.desc")}</p>
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4">
              <p className="text-xs font-semibold text-green-500">{t("mc4.exclusion.inclusion")}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{t("mc4.exclusion.inclusion.desc")}</p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
              <p className="text-xs font-semibold text-destructive">{t("mc4.exclusion.exclusion")}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{t("mc4.exclusion.exclusion.desc")}</p>
            </div>
          </div>
          <div className="grid gap-4 mt-4 sm:grid-cols-2">
            <FlashCard
              front={t("mc4.fc.bathtub.front")}
              back={t("mc4.fc.bathtub.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc4.fc.exclusion.front")}
              back={t("mc4.fc.exclusion.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Scale className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.bathtub.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.bathtub.desc")}</p>
          <BathtubSlider
            labels={{
              title: t("mc4.bathtub.slider.title"),
              blockSize: t("mc4.bathtub.slider.blockSize"),
              tiny: t("mc4.bathtub.slider.tiny"),
              huge: t("mc4.bathtub.slider.huge"),
              sendCost: t("mc4.bathtub.slider.sendCost"),
              receiveCost: t("mc4.bathtub.slider.receiveCost"),
              custodyKeys: t("mc4.bathtub.slider.custodyKeys"),
              verifyNodes: t("mc4.bathtub.slider.verifyNodes"),
              leftTitle: t("mc4.bathtub.slider.leftTitle"),
              leftDesc: t("mc4.bathtub.slider.leftDesc"),
              rightTitle: t("mc4.bathtub.slider.rightTitle"),
              rightDesc: t("mc4.bathtub.slider.rightDesc"),
              sweetSpot: t("mc4.bathtub.slider.sweetSpot"),
              sweetSpotDesc: t("mc4.bathtub.slider.sweetSpotDesc"),
            }}
          />
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-destructive">{t("mc4.blockchain.bad")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.blockchain.bad.desc")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc4.quiz3.q")}
          options={[
            { label: "Bitcoin can only handle 7 transactions per second", value: "a" },
            { label: "Small blocks = expensive to send; large blocks = expensive to verify. Both centralize. Need second layers.", value: "b" },
            { label: "There is no scalability problem, just increase the block size", value: "c" },
            { label: "Mining is too energy-intensive", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc4.quiz3.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
