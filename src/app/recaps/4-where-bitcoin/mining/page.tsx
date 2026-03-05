"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Pickaxe, GitBranch } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import HalvingChart from "@/components/recap-kit/HalvingChart";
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

export default function MiningPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("mining", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("mining")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "mining");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc4.card.mining.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Pickaxe className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.pow.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.pow.desc")}</p>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-amber-500">{t("mc4.pow.reuse")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.pow.reuse.desc")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">{t("mc4.fees.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.fees.desc")}</p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">{t("mc4.mining.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.mining.desc")}</p>
          </div>
          <FlashCard
            front={t("mc4.fc.mining.front")}
            back={t("mc4.fc.mining.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
          <div className="grid gap-3 mt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
              <p className="text-xs font-semibold text-primary">{t("mc4.bitgold.title")}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.bitgold.desc")}</p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
              <p className="text-xs font-semibold text-destructive">{t("mc4.pos.title")}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.pos.desc")}</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">½</div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.halving.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.halving.desc")}</p>
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-cyan-500">{t("mc4.halving.current")}</p>
          </div>
          <HalvingChart
            labels={{
              title: t("mc4.halving.chart.title"),
              epoch: t("mc4.halving.chart.epoch"),
              reward: t("mc4.halving.chart.reward"),
              totalSupply: t("mc4.halving.chart.totalSupply"),
              sats: t("mc4.halving.chart.sats"),
              btc: t("mc4.halving.chart.btc"),
              year: t("mc4.halving.chart.year"),
              remaining: t("mc4.halving.chart.remaining"),
              maxSupply: t("mc4.halving.chart.maxSupply"),
              halvingExplanation: t("mc4.halving.chart.halvingExplanation"),
              convergence: t("mc4.halving.chart.convergence"),
            }}
          />
          <div className="grid gap-4 mt-4 sm:grid-cols-2">
            <FlashCard
              front={t("mc4.fc.halving.front")}
              back={t("mc4.fc.halving.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
            <FlashCard
              front={t("mc4.fc.difficulty.front")}
              back={t("mc4.fc.difficulty.back")}
              frontLabel={t("flashcard.concept")}
              backLabel={t("flashcard.definition")}
            />
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-amber-500">{t("mc4.satoshi.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.satoshi.desc")}</p>
          </div>
          <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-green-500">{t("mc4.scarcity.title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.scarcity.desc")}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500">
              <GitBranch className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc4.difficulty.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc4.difficulty.desc")}</p>
          <div className="space-y-2 mt-4">
            {[
              { time: "= 2 weeks", action: "Difficulty stays", color: "border-green-500/20 bg-green-500/5 text-green-500" },
              { time: "> 2 weeks", action: "Difficulty ↓", color: "border-primary/20 bg-primary/5 text-primary" },
              { time: "< 2 weeks", action: "Difficulty ↑", color: "border-destructive/20 bg-destructive/5 text-destructive" },
            ].map((rule) => (
              <div key={rule.time} className={`rounded-lg border px-4 py-2.5 ${rule.color}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs">{rule.time}</span>
                  <span className="text-xs font-semibold">{rule.action}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-center mt-4">
            <p className="font-mono text-2xl font-bold text-amber-500">~10 min</p>
            <p className="text-[10px] text-muted-foreground mt-1">Target block time → 210,000 blocks ≈ 4 years → Halving cycle</p>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-destructive">{t("mc4.difficulty.orphans")}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("mc4.difficulty.orphans.desc")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
        <MiniQuiz
          question={t("mc4.quiz2.q")}
          options={[
            { label: "It makes mining more profitable", value: "a" },
            { label: "Without it, emission never reaches zero — the halving creates a convergent series producing exactly 21M BTC", value: "b" },
            { label: "It prevents double-spending attacks", value: "c" },
            { label: "It's not necessary, it's just a convention", value: "d" },
          ]}
          correctValue="b"
          explanation={t("mc4.quiz2.a")}
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc4.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
