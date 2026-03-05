"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Network } from "lucide-react";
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

export default function ChannelsPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("channels", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("channels")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "channels");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc8.card.channels.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Network className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc8.channel.open.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.channel.open.desc")}</p>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.channel.refund")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.channel.state.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.channel.state.desc")}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.channel.security.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.channel.security.desc")}</p>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold">{t("mc8.channel.security.race")}</p>
          </div>
          <FlashCard
            front={t("mc8.fc.channel.front")}
            back={t("mc8.fc.channel.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc8.quiz2.q")}
          options={[
            { label: "La multifirma 2-de-2 obliga a ambos a cooperar", value: "a" },
            { label: "La transacción de reembolso firmada antes de la financiación", value: "b" },
            { label: "El time lock evita ataques", value: "c" },
            { label: "La transacción de justicia", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc8.quiz2.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
