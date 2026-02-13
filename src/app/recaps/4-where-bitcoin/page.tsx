"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Pickaxe,
  Scale,
  TrendingUp,
  RotateCcw,
  Zap,
  ShieldAlert,
  Newspaper,
  GitBranch,
} from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import ScrollyTeller from "@/components/recap-kit/ScrollyTeller";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import TabNav from "@/components/recap-kit/TabNav";
import MerkleTreeDemo from "@/components/recap-kit/MerkleTreeDemo";
import HalvingChart from "@/components/recap-kit/HalvingChart";
import BathtubSlider from "@/components/recap-kit/BathtubSlider";
import LightningRouteDemo from "@/components/recap-kit/LightningRouteDemo";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "4-where-bitcoin";

const SECTIONS = [
  // Tab 1: Timechain
  { id: "recap", label: "Recap" },
  { id: "timechain", label: "Timechain" },
  { id: "merkle", label: "Merkle" },
  { id: "quiz-1", label: "Quiz 1" },
  // Tab 2: Mining & Scarcity
  { id: "pow", label: "PoW" },
  { id: "halving", label: "Halving" },
  { id: "difficulty", label: "Difficulty" },
  { id: "quiz-2", label: "Quiz 2" },
  // Tab 3: Scalability
  { id: "exclusion", label: "Exclusion" },
  { id: "bathtub", label: "Bathtub" },
  { id: "quiz-3", label: "Quiz 3" },
  // Tab 4: Adoption
  { id: "lightning", label: "Lightning" },
  { id: "lightning-demo", label: "LN Demo" },
  { id: "volatility", label: "Volatility" },
  { id: "quiz-4", label: "Quiz 4" },
  { id: "resources", label: "Resources" },
];

export default function WhereBitcoinPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("tab-1");

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved && saved.completedSections.length > 0) {
      setCompleted(saved.completedSections);
    }
  }, []);

  const handleReset = () => {
    resetProgress();
    setCompleted([]);
    setActiveTab("tab-1");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionVisible = useCallback((sectionId: string) => {
    setCompleted((prev) => {
      if (prev.includes(sectionId)) return prev;
      markSectionComplete(SLUG, sectionId);
      return [...prev, sectionId];
    });
  }, []);

  const handleQuiz1 = () => handleSectionVisible("quiz-1");
  const handleQuiz2 = () => handleSectionVisible("quiz-2");
  const handleQuiz3 = () => handleSectionVisible("quiz-3");
  const handleQuiz4 = () => handleSectionVisible("quiz-4");
  const handleLightningComplete = () => handleSectionVisible("lightning-demo");

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  const tabs = [
    { id: "tab-1", label: t("mc4.tab.timechain"), icon: <Clock className="h-3.5 w-3.5" /> },
    { id: "tab-2", label: t("mc4.tab.mining"), icon: <Pickaxe className="h-3.5 w-3.5" /> },
    { id: "tab-3", label: t("mc4.tab.scalability"), icon: <Scale className="h-3.5 w-3.5" /> },
    { id: "tab-4", label: t("mc4.tab.adoption"), icon: <TrendingUp className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          {t("recap.back")}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc4.date")} · {t("mc4.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Where Bitcoin:{" "}
            <span className="text-amber-500">
              Blockchain, Mining &amp; Lightning
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc4.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc4.speaker")} · {t("mc4.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Timechain</Badge>
            <Badge variant="outline" className="text-xs">Mining</Badge>
            <Badge variant="outline" className="text-xs">Halving</Badge>
            <Badge variant="outline" className="text-xs">Lightning</Badge>
            <Badge variant="outline" className="text-xs">Scalability</Badge>
          </div>
        </motion.div>
      </div>

      {/* Progress */}
      <ProgressCheckpoint
        sections={SECTIONS}
        completedSections={completed}
        progressLabel={t("progress.label")}
      />

      <Separator className="opacity-50" />

      {/* Tab Navigation */}
      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ==================== TAB 1: TIMECHAIN ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "recap",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc4.recap.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.recap.desc")}
                  </p>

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

                  <CheckpointNode
                    label={t("mc4.recap.title")}
                    completed={completed.includes("recap")}
                  />
                </div>
              ),
            },
            {
              id: "timechain",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      <Clock className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.timechain.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.timechain.desc")}
                  </p>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs leading-relaxed text-muted-foreground italic">
                      {t("mc4.timechain.hype")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc4.fc.timechain.front")}
                    back={t("mc4.fc.timechain.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  {/* Timestamp & Newspaper */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2">
                      <Newspaper className="h-4 w-4 text-muted-foreground" />
                      {t("mc4.timestamp.title")}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("mc4.timestamp.desc")}
                    </p>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-xs font-semibold text-destructive mb-1">
                        {t("mc4.timestamp.problems")}
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        <li>• {t("mc4.timestamp.privacy")}</li>
                        <li>• {t("mc4.timestamp.scale")}</li>
                      </ul>
                    </div>
                  </div>

                  <CheckpointNode
                    label={t("mc4.timechain.title")}
                    completed={completed.includes("timechain")}
                  />
                </div>
              ),
            },
            {
              id: "merkle",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc4.merkle.title")}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.merkle.desc")}
                  </p>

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

                  {/* Hash chain */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground mb-1">
                      {t("mc4.hashchain.title")}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.hashchain.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc4.merkle.title")}
                    completed={completed.includes("merkle")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Timechain
                  </h3>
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
                    onCorrect={handleQuiz1}
                  />
                  <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: MINING & SCARCITY ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "pow",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      <Pickaxe className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.pow.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.pow.desc")}
                  </p>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">{t("mc4.pow.reuse")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.pow.reuse.desc")}
                    </p>
                  </div>

                  {/* Fees */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.fees.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.fees.desc")}
                    </p>
                  </div>

                  {/* Mining */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.mining.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.mining.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc4.fc.mining.front")}
                    back={t("mc4.fc.mining.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  {/* Bit Gold & PoS */}
                  <div className="space-y-3">
                    <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                      <p className="text-xs font-semibold text-primary">{t("mc4.bitgold.title")}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {t("mc4.bitgold.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-xs font-semibold text-destructive">{t("mc4.pos.title")}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {t("mc4.pos.desc")}
                      </p>
                    </div>
                  </div>

                  <CheckpointNode
                    label={t("mc4.pow.title")}
                    completed={completed.includes("pow")}
                  />
                </div>
              ),
            },
            {
              id: "halving",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      ½
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.halving.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.halving.desc")}
                  </p>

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

                  <div className="grid gap-4 sm:grid-cols-2">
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

                  {/* Satoshis & Bitcoins */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">{t("mc4.satoshi.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.satoshi.desc")}
                    </p>
                  </div>

                  {/* Scarcity */}
                  <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-green-500">{t("mc4.scarcity.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.scarcity.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc4.halving.title")}
                    completed={completed.includes("halving")}
                  />
                </div>
              ),
            },
            {
              id: "difficulty",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      <GitBranch className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.difficulty.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.difficulty.desc")}
                  </p>

                  {/* Difficulty rules */}
                  <div className="space-y-2">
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

                  {/* Target: 10 min */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-center">
                    <p className="font-mono text-2xl font-bold text-amber-500">~10 min</p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Target block time → 210,000 blocks ≈ 4 years → Halving cycle
                    </p>
                  </div>

                  {/* Orphan branches */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">{t("mc4.difficulty.orphans")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.difficulty.orphans.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc4.difficulty.title")}
                    completed={completed.includes("difficulty")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Mining &amp; Scarcity
                  </h3>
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
                    onCorrect={handleQuiz2}
                  />
                  <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: SCALABILITY ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "exclusion",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-sm font-bold">
                      <ShieldAlert className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.exclusion.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.exclusion.desc")}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4">
                      <p className="text-xs font-semibold text-green-500">{t("mc4.exclusion.inclusion")}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {t("mc4.exclusion.inclusion.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                      <p className="text-xs font-semibold text-destructive">{t("mc4.exclusion.exclusion")}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {t("mc4.exclusion.exclusion.desc")}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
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

                  <CheckpointNode
                    label={t("mc4.exclusion.title")}
                    completed={completed.includes("exclusion")}
                  />
                </div>
              ),
            },
            {
              id: "bathtub",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                      <Scale className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.bathtub.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.bathtub.desc")}
                  </p>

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

                  {/* Blockchain bad */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">{t("mc4.blockchain.bad")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.blockchain.bad.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc4.bathtub.title")}
                    completed={completed.includes("bathtub")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Scalability
                  </h3>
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
                    onCorrect={handleQuiz3}
                  />
                  <CheckpointNode label="Quiz 3" completed={completed.includes("quiz-3")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 4: ADOPTION ==================== */}
      {activeTab === "tab-4" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "lightning",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      <Zap className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.lightning.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.lightning.desc")}
                  </p>

                  {/* Routing */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">{t("mc4.routing.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.routing.desc")}
                    </p>
                  </div>

                  {/* HTLCs */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.htlc.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.htlc.desc")}
                    </p>
                  </div>

                  {/* Multipath */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.multipath.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.multipath.desc")}
                    </p>
                  </div>

                  {/* Privacy */}
                  <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-purple-500">{t("mc4.lightning.privacy")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.lightning.privacy.desc")}
                    </p>
                  </div>

                  {/* PTLC */}
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-cyan-500">{t("mc4.ptlc.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.ptlc.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc4.fc.lightning.front")}
                    back={t("mc4.fc.lightning.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc4.lightning.title")}
                    completed={completed.includes("lightning")}
                  />
                </div>
              ),
            },
            {
              id: "lightning-demo",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc4.lightning.demo.title")}
                  </h3>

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

                  <CheckpointNode
                    label={t("mc4.lightning.demo.title")}
                    completed={completed.includes("lightning-demo")}
                  />
                </div>
              ),
            },
            {
              id: "volatility",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc4.volatility.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.volatility.desc")}
                  </p>

                  {/* Power Law */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <p className="text-xs font-semibold text-primary">{t("mc4.powerlaw.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.powerlaw.desc")}
                    </p>
                    <p className="mt-2 text-xs text-destructive/80 italic">
                      {t("mc4.powerlaw.warning")}
                    </p>
                  </div>

                  {/* Three factors */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.cycles.title")}</p>
                    {[
                      { name: t("mc4.cycles.demand"), desc: t("mc4.cycles.demand.desc"), color: "border-primary/20 bg-primary/5 text-primary" },
                      { name: t("mc4.cycles.inflation"), desc: t("mc4.cycles.inflation.desc"), color: "border-amber-500/20 bg-amber-500/5 text-amber-500" },
                      { name: t("mc4.cycles.fouryear"), desc: t("mc4.cycles.fouryear.desc"), color: "border-cyan-500/20 bg-cyan-500/5 text-cyan-500" },
                    ].map((factor) => (
                      <div key={factor.name} className={`rounded-lg border px-4 py-3 ${factor.color}`}>
                        <p className="text-xs font-semibold">{factor.name}</p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                          {factor.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Gresham */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">{t("mc4.gresham.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.gresham.desc")}
                    </p>
                  </div>

                  {/* Tether */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">{t("mc4.tether.title")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.tether.desc")}
                    </p>
                  </div>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">{t("mc4.tether.risk")}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc4.tether.risk.desc")}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <FlashCard
                      front={t("mc4.fc.powerlaw.front")}
                      back={t("mc4.fc.powerlaw.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc4.fc.gresham.front")}
                      back={t("mc4.fc.gresham.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc4.fc.lightning.front")}
                      back={t("mc4.fc.lightning.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>

                  <CheckpointNode
                    label={t("mc4.volatility.title")}
                    completed={completed.includes("volatility")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-4",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Adoption
                  </h3>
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
                    onCorrect={handleQuiz4}
                  />
                  <CheckpointNode label="Quiz 4" completed={completed.includes("quiz-4")} />
                </div>
              ),
            },
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc4.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc4.resources.desc")}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Bitcoin: A Peer-to-Peer Electronic Cash System&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Satoshi Nakamoto (2008)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;On Stake and Consensus&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Andrew Poelstra (2015)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;The Bitcoin Lightning Network&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Joseph Poon &amp; Tadge Dryja (2016)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Bit Gold&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Nick Szabo (2005)
                      </p>
                    </div>
                  </div>

                  <CheckpointNode
                    label={t("recap.completed")}
                    completed={completed.includes("resources")}
                    active
                  />

                  {!completed.includes("resources") && (
                    <button
                      onClick={handleFinalSection}
                      className="w-full rounded-lg bg-amber-500 py-3 text-xs font-semibold text-black transition-all hover:opacity-90"
                    >
                      {t("recap.complete")}
                    </button>
                  )}
                </div>
              ),
            },
          ]}
        />
      )}

      {/* Footer */}
      <Separator className="opacity-50" />
      <div className="flex items-center justify-between pb-8">
        <Link
          href="/"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          ← {t("recap.back")}
        </Link>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
        >
          <RotateCcw className="h-3 w-3" />
          {t("recap.reset")}
        </button>
      </div>
    </div>
  );
}
