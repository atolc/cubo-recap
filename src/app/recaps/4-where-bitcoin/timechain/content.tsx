"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Newspaper } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import MerkleTreeDemo from "@/components/recap-kit/MerkleTreeDemo";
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

export default function TimechainPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("timechain", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("timechain")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "timechain");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc4.card.timechain.title")}</h1>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc4.recap.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc4.recap.desc")}</p>
          <ConceptMap
            nodes={[
              { id: "why", label: "Why Bitcoin", x: 80, y: 40, description: "Collectibles → Fiat → Digital Credit" },
              { id: "ecash", label: "eCash", x: 240, y: 40, description: "Digital cash, but centralized issuer" },
              { id: "rpow", label: "RPOW", x: 400, y: 40, description: "Reusable PoW, but trusted mint" },
              { id: "blockchain", label: "Timechain", x: 550, y: 40, description: "PoW as timestamp, no trusted party" },
              { id: "privacy", label: "Privacy ✗", x: 160, y: 120, description: "Digital credit exposes identity" },
              { id: "censor", label: "Censorship ✗", x: 320, y: 120, description: "Centralized issuer can be shut down" },
              { id: "timeline", label: "Timeline ✗", x: 480, y: 120, description: "Trusted mint for ordering" },
            ]}
            edges={[
              { from: "why", to: "ecash", label: "fix privacy" },
              { from: "ecash", to: "rpow", label: "fix censorship" },
              { from: "rpow", to: "blockchain", label: "fix timeline" },
              { from: "why", to: "privacy" },
              { from: "ecash", to: "censor" },
              { from: "rpow", to: "timeline" },
            ]}
            height={180}
          />
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Clock className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.timechain.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.timechain.desc")}</p>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs leading-relaxed text-muted-foreground italic">{t("mc4.timechain.hype")}</p>
          </div>
          <FlashCard
            front={t("mc4.fc.timechain.front")}
            back={t("mc4.fc.timechain.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2 mb-3">
            <Newspaper className="h-4 w-4 text-muted-foreground" />
            {t("mc4.timestamp.title")}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.timestamp.desc")}</p>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-destructive mb-1">{t("mc4.timestamp.problems")}</p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>• {t("mc4.timestamp.privacy")}</li>
              <li>• {t("mc4.timestamp.scale")}</li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold tracking-tight mb-3">{t("mc4.merkle.title")}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc4.merkle.desc")}</p>
          <MerkleTreeDemo
            labels={{
              title: t("mc4.merkle.demo.title"),
              documents: t("mc4.merkle.demo.documents"),
              hashOf: t("mc4.merkle.demo.hashOf"),
              merkleRoot: t("mc4.merkle.demo.root"),
              rootExplanation: t("mc4.merkle.demo.rootExplanation"),
              proofTitle: t("mc4.merkle.demo.proofTitle"),
              proofExplanation: t("mc4.merkle.demo.proofExplanation"),
              chainTitle: t("mc4.merkle.demo.chainTitle"),
              chainExplanation: t("mc4.merkle.demo.chainExplanation"),
              tapDoc: t("mc4.merkle.demo.tapDoc"),
            }}
          />
          <FlashCard
            front={t("mc4.fc.merkle.front")}
            back={t("mc4.fc.merkle.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-foreground mb-1">{t("mc4.hashchain.title")}</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{t("mc4.hashchain.desc")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc4.quiz1.q")}
          options={[
            { label: "Because each block contains a clock", value: "a" },
            { label: "Because it establishes a reliable, decentralized timeline making past changes prohibitively expensive", value: "b" },
            { label: "Because blocks are created at exact time intervals", value: "c" },
            { label: "Because Satoshi liked the name better", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc4.quiz1.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
