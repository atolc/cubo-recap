"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Brain,
  Clock,
  Landmark,
  RotateCcw,
  BookOpen,
  Scale,
  Heart,
  Flame,
  Handshake,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import ScrollyTeller from "@/components/recap-kit/ScrollyTeller";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import TabNav from "@/components/recap-kit/TabNav";
import TimePreferenceSlider from "@/components/recap-kit/TimePreferenceSlider";
import TaxGrowthDemo from "@/components/recap-kit/TaxGrowthDemo";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "5-temporal-preference";

const SECTIONS = [
  // Tab 1: Praxeology
  { id: "praxeology", label: "Praxeology" },
  { id: "axioms", label: "Axioms" },
  { id: "action", label: "Action" },
  { id: "quiz-1", label: "Quiz 1" },
  // Tab 2: Time Preference
  { id: "time-preference", label: "Time Pref" },
  { id: "crusoe", label: "Crusoe" },
  { id: "capital", label: "Capital" },
  { id: "quiz-2", label: "Quiz 2" },
  // Tab 3: Money & Civilization
  { id: "money", label: "Money" },
  { id: "bitcoin", label: "Bitcoin" },
  { id: "civilization", label: "Civilization" },
  { id: "quiz-3", label: "Quiz 3" },
  { id: "resources", label: "Resources" },
];

export default function TemporalPreferencePage() {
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

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  const tabs = [
    { id: "tab-1", label: t("mc5.tab.praxeology"), icon: <Brain className="h-3.5 w-3.5" /> },
    { id: "tab-2", label: t("mc5.tab.preference"), icon: <Clock className="h-3.5 w-3.5" /> },
    { id: "tab-3", label: t("mc5.tab.money"), icon: <Landmark className="h-3.5 w-3.5" /> },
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
              {t("mc5.date")} · {t("mc5.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Temporal Preference:{" "}
            <span className="text-amber-500">
              Praxeology, Money &amp; Civilization
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc5.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc5.speaker")} · {t("mc5.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Praxeology</Badge>
            <Badge variant="outline" className="text-xs">Time Preference</Badge>
            <Badge variant="outline" className="text-xs">Austrian Economics</Badge>
            <Badge variant="outline" className="text-xs">Capital</Badge>
            <Badge variant="outline" className="text-xs">Civilization</Badge>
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

      {/* ==================== TAB 1: PRAXEOLOGY ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "praxeology",
              content: (
                <div className="space-y-6">
                  {/* Speaker intro */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      {t("mc5.intro.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.intro.desc")}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                      <Brain className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.praxeology.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.praxeology.desc")}
                  </p>

                  {/* A posteriori vs A priori */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        A Posteriori
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.empirical.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                      <p className="text-xs font-semibold text-primary">
                        A Priori
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.praxeology.desc")}
                      </p>
                    </div>
                  </div>

                  {/* Why not empirical */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc5.whynot.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.whynot.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.praxeology.front")}
                    back={t("mc5.fc.praxeology.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc5.praxeology.title")}
                    completed={completed.includes("praxeology")}
                  />
                </div>
              ),
            },
            {
              id: "axioms",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc5.axiom1.title")}
                  </h3>

                  {/* Axiom 1 */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      Axiom #1
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.axiom1.desc")}
                    </p>
                  </div>

                  {/* Axiom 2 */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      Axiom #2
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.axiom2.desc")}
                    </p>
                  </div>

                  {/* Self-proving paradox visual */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 px-5 py-4 text-center space-y-2">
                    <p className="text-xs text-primary font-semibold">
                      ∀ argument against axiom → uses the axiom → proves the axiom ∎
                    </p>
                    <p className="text-[10px] text-muted-foreground italic">
                      Logically irrefutable — cannot be denied without self-contradiction
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.action.front")}
                    back={t("mc5.fc.action.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label="Axioms"
                    completed={completed.includes("axioms")}
                  />
                </div>
              ),
            },
            {
              id: "action",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.action.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.action.desc")}
                  </p>

                  <div className="space-y-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {t("mc5.action.rational")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {t("mc5.action.inaction")}
                      </p>
                    </div>
                  </div>

                  {/* Values hierarchy */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <p className="text-xs font-semibold text-primary">
                      {t("mc5.values.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.values.desc")}
                    </p>
                  </div>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs leading-relaxed text-muted-foreground italic">
                      &ldquo;{t("mc5.values.politician")}&rdquo;
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.ordinal.front")}
                    back={t("mc5.fc.ordinal.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <ConceptMap
                    nodes={[
                      { id: "action", label: "Human Action", x: 300, y: 30, description: "Purposeful behavior" },
                      { id: "unease", label: "Uneasiness", x: 80, y: 30, description: "Motivates all action" },
                      { id: "values", label: "Value Hierarchy", x: 530, y: 30, description: "Ordinal, not cardinal" },
                      { id: "rational", label: "Rational = Purposeful", x: 190, y: 110, description: "Not 'smart', just intentional" },
                      { id: "inaction", label: "Inaction = Action", x: 420, y: 110, description: "Choosing not to act is a choice" },
                      { id: "revealed", label: "Revealed Preferences", x: 300, y: 110, description: "Actions, not words" },
                    ]}
                    edges={[
                      { from: "unease", to: "action", label: "drives" },
                      { from: "action", to: "values", label: "reveals" },
                      { from: "action", to: "rational" },
                      { from: "action", to: "inaction" },
                      { from: "values", to: "revealed" },
                    ]}
                    height={160}
                  />

                  <CheckpointNode
                    label={t("mc5.action.title")}
                    completed={completed.includes("action")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Praxeology
                  </h3>
                  <MiniQuiz
                    question={t("mc5.quiz1.q")}
                    options={[
                      { label: "Because economists decided it should be", value: "a" },
                      { label: "Because human action is purposeful and free — its axioms are logically irrefutable, proven true by any attempt to deny them", value: "b" },
                      { label: "Because it uses statistical methods", value: "c" },
                      { label: "Because it was invented before empirical science", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc5.quiz1.a")}
                    onCorrect={handleQuiz1}
                  />
                  <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: TIME PREFERENCE ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "time-preference",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      <Clock className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.tp.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.tp.desc")}
                  </p>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs leading-relaxed text-muted-foreground italic">
                      {t("mc5.tp.formal")}
                    </p>
                  </div>

                  {/* Time: The Ultimate Resource */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      {t("mc5.time.title")}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("mc5.time.desc")}
                    </p>
                    <div className="space-y-2">
                      <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-2.5">
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {t("mc5.time.mortality")}
                        </p>
                      </div>
                      <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
                        <p className="text-xs leading-relaxed text-muted-foreground italic">
                          {t("mc5.time.immortal")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Praxeological time framework */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 space-y-2">
                    <p className="text-xs font-semibold text-primary">
                      {t("mc5.prax.time.title")}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: t("mc5.prax.time.past"), icon: "←" },
                        { label: t("mc5.prax.time.present"), icon: "●" },
                        { label: t("mc5.prax.time.future"), icon: "→" },
                      ].map((item) => (
                        <div key={item.icon} className="rounded-md border border-primary/10 bg-primary/5 px-2.5 py-2 text-center">
                          <p className="text-sm mb-0.5">{item.icon}</p>
                          <p className="text-[10px] text-muted-foreground">{item.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      {t("mc5.prax.time.extended")}
                    </p>
                  </div>

                  {/* High vs Low */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Flame className="h-3.5 w-3.5 text-destructive" />
                        <p className="text-xs font-semibold text-destructive">
                          {t("mc5.highlow.high")}
                        </p>
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.highlow.high.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Heart className="h-3.5 w-3.5 text-green-500" />
                        <p className="text-xs font-semibold text-green-500">
                          {t("mc5.highlow.low")}
                        </p>
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.highlow.low.desc")}
                      </p>
                    </div>
                  </div>

                  <TimePreferenceSlider
                    labels={{
                      title: t("mc5.tp.slider.title"),
                      high: t("mc5.tp.slider.high"),
                      low: t("mc5.tp.slider.low"),
                      highDesc: t("mc5.tp.slider.highDesc"),
                      lowDesc: t("mc5.tp.slider.lowDesc"),
                      level: t("mc5.tp.slider.level"),
                      fear: t("mc5.tp.slider.fear"),
                      love: t("mc5.tp.slider.love"),
                      horizon: t("mc5.tp.slider.horizon"),
                      horizonShort: t("mc5.tp.slider.horizonShort"),
                      horizonLong: t("mc5.tp.slider.horizonLong"),
                      savings: t("mc5.tp.slider.savings"),
                      savingsLow: t("mc5.tp.slider.savingsLow"),
                      savingsHigh: t("mc5.tp.slider.savingsHigh"),
                      production: t("mc5.tp.slider.production"),
                      productionSimple: t("mc5.tp.slider.productionSimple"),
                      productionComplex: t("mc5.tp.slider.productionComplex"),
                    }}
                  />

                  <FlashCard
                    front={t("mc5.fc.tp.front")}
                    back={t("mc5.fc.tp.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  {/* Marshmallow experiment */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      🍬 {t("mc5.marshmallow.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.marshmallow.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc5.tp.title")}
                    completed={completed.includes("time-preference")}
                  />
                </div>
              ),
            },
            {
              id: "crusoe",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    🏝️ {t("mc5.crusoe.title")}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.crusoe.desc")}
                  </p>

                  {/* Crusoe decision comparison */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-sm mb-1">🤲</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {t("mc5.crusoe.hands")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
                      <p className="text-sm mb-1">🪢</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {t("mc5.crusoe.net")}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      🐟 → 💰
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.crusoe.capital")}
                    </p>
                  </div>

                  {/* Production time components */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc5.production.title")}
                    </p>
                    {[
                      { label: t("mc5.production.work"), icon: "⚒️" },
                      { label: t("mc5.production.wait"), icon: "⏳" },
                      { label: t("mc5.production.foresight"), icon: "🔭" },
                      { label: t("mc5.production.utility"), icon: "📈" },
                    ].map((item) => (
                      <div key={item.icon} className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2">
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {item.icon} {item.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <FlashCard
                    front={t("mc5.fc.capital.front")}
                    back={t("mc5.fc.capital.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc5.crusoe.title")}
                    completed={completed.includes("crusoe")}
                  />
                </div>
              ),
            },
            {
              id: "capital",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 text-sm font-bold">
                      <Scale className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.capital.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.capital.desc")}
                  </p>

                  {/* Tax impact */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc5.tax.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.tax.desc")}
                    </p>
                  </div>

                  <TaxGrowthDemo
                    labels={{
                      title: t("mc5.tax.demo.title"),
                      taxRate: t("mc5.tax.demo.taxRate"),
                      year: t("mc5.tax.demo.year"),
                      trees: t("mc5.tax.demo.trees"),
                      apples: t("mc5.tax.demo.apples"),
                      freeMarket: t("mc5.tax.demo.freeMarket"),
                      withTax: t("mc5.tax.demo.withTax"),
                      lostGrowth: t("mc5.tax.demo.lostGrowth"),
                      explanation: t("mc5.tax.demo.explanation"),
                      reset: t("mc5.tax.demo.reset"),
                      noTax: t("mc5.tax.demo.noTax"),
                      lowTax: t("mc5.tax.demo.lowTax"),
                      highTax: t("mc5.tax.demo.highTax"),
                      confiscatory: t("mc5.tax.demo.confiscatory"),
                    }}
                  />

                  {/* Interest rates */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc5.interest.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.interest.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.marshmallow.front")}
                    back={t("mc5.fc.marshmallow.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc5.capital.title")}
                    completed={completed.includes("capital")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Time Preference
                  </h3>
                  <MiniQuiz
                    question={t("mc5.quiz2.q")}
                    options={[
                      { label: "Because banks set it that way", value: "a" },
                      { label: "Because humans are mortal and time is the scarcest resource — nobody wants to postpone satisfaction indefinitely", value: "b" },
                      { label: "Because inflation makes money worth less over time", value: "c" },
                      { label: "It's not always positive, some people prefer waiting", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc5.quiz2.a")}
                    onCorrect={handleQuiz2}
                  />
                  <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: MONEY & CIVILIZATION ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "money",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      <Landmark className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.money.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.money.desc")}
                  </p>

                  {/* Two problems */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc5.money.problems.title")}
                    </p>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        1. {t("mc5.money.problems.coincidence")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2.5">
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        2. {t("mc5.money.problems.calculation")}
                      </p>
                    </div>
                  </div>

                  {/* Properties of money */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <p className="text-xs font-semibold text-primary mb-2">
                      {t("mc5.properties.title")}
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        t("mc5.properties.durability"),
                        t("mc5.properties.portability"),
                        t("mc5.properties.divisibility"),
                        t("mc5.properties.uniformity"),
                        t("mc5.properties.scarcity"),
                        t("mc5.properties.acceptance"),
                      ].map((prop, i) => (
                        <div
                          key={prop}
                          className={cn(
                            "rounded-md border px-2.5 py-1.5 text-center text-[10px] font-semibold",
                            i < 5
                              ? "border-green-500/20 bg-green-500/5 text-green-500"
                              : "border-amber-500/20 bg-amber-500/5 text-amber-500"
                          )}
                        >
                          {i < 5 ? "✓" : "⏳"} {prop}
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-[10px] text-muted-foreground italic">
                      {t("mc5.properties.note")}
                    </p>
                  </div>

                  {/* Prices */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc5.prices.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.prices.desc")}
                    </p>
                  </div>

                  {/* Socialism */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc5.socialism.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.socialism.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.money.front")}
                    back={t("mc5.fc.money.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc5.money.title")}
                    completed={completed.includes("money")}
                  />
                </div>
              ),
            },
            {
              id: "bitcoin",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    ₿ {t("mc5.bitcoin.title")}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.bitcoin.desc")}
                  </p>

                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs leading-relaxed text-muted-foreground italic">
                      &ldquo;{t("mc5.bitcoin.abstract")}&rdquo;
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.socialism.front")}
                    back={t("mc5.fc.socialism.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <CheckpointNode
                    label={t("mc5.bitcoin.title")}
                    completed={completed.includes("bitcoin")}
                  />
                </div>
              ),
            },
            {
              id: "civilization",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500 text-sm font-bold">
                      <Handshake className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc5.civilization.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.civilization.desc")}
                  </p>

                  {/* Competition types */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Swords className="h-3.5 w-3.5 text-destructive" />
                        <p className="text-xs font-semibold text-destructive">
                          {t("mc5.competition.title").split(" vs.")[0]}
                        </p>
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.competition.biological")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Handshake className="h-3.5 w-3.5 text-green-500" />
                        <p className="text-xs font-semibold text-green-500">
                          Catallactic
                        </p>
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {t("mc5.competition.catallactic")}
                      </p>
                    </div>
                  </div>

                  {/* Freedom */}
                  <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <p className="text-xs font-semibold text-primary">
                      {t("mc5.freedom.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.freedom.desc")}
                    </p>
                  </div>

                  {/* Slavery */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc5.slavery.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.slavery.desc")}
                    </p>
                  </div>

                  {/* El Salvador */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      🇸🇻 {t("mc5.salvador.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc5.salvador.desc")}
                    </p>
                  </div>

                  <FlashCard
                    front={t("mc5.fc.civilization.front")}
                    back={t("mc5.fc.civilization.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <ConceptMap
                    nodes={[
                      { id: "trade", label: "Voluntary Trade", x: 300, y: 25, description: "Civilization" },
                      { id: "catallactic", label: "Catallactic", x: 120, y: 25, description: "Free market competition" },
                      { id: "biological", label: "Biological", x: 480, y: 25, description: "Force & coercion" },
                      { id: "freedom", label: "Freedom", x: 80, y: 100, description: "Sphere of choice" },
                      { id: "coercion", label: "Coercion", x: 520, y: 100, description: "Taxes + inflation" },
                      { id: "lowtp", label: "Low Time Pref", x: 200, y: 100, description: "Love, capital, beauty" },
                      { id: "hightp", label: "High Time Pref", x: 400, y: 100, description: "Fear, consumption" },
                    ]}
                    edges={[
                      { from: "catallactic", to: "trade", label: "enables" },
                      { from: "trade", to: "biological", label: "vs." },
                      { from: "catallactic", to: "freedom" },
                      { from: "biological", to: "coercion" },
                      { from: "freedom", to: "lowtp" },
                      { from: "coercion", to: "hightp" },
                    ]}
                    height={150}
                  />

                  <CheckpointNode
                    label={t("mc5.civilization.title")}
                    completed={completed.includes("civilization")}
                  />
                </div>
              ),
            },
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Money &amp; Civilization
                  </h3>
                  <MiniQuiz
                    question={t("mc5.quiz3.q")}
                    options={[
                      { label: "Because people are lazy under socialism", value: "a" },
                      { label: "Because it lacks price signals — the central planner can't know what to produce without a free market to reveal what people want", value: "b" },
                      { label: "Because socialism doesn't use money", value: "c" },
                      { label: "Because there are no entrepreneurs in socialism", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc5.quiz3.a")}
                    onCorrect={handleQuiz3}
                  />
                  <CheckpointNode label="Quiz 3" completed={completed.includes("quiz-3")} />
                </div>
              ),
            },
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc5.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc5.resources.desc")}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Sovereignty Through Mathematics&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Knut Svanholm (2019)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Bitcoin: Everything Divided by 21 Million&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Knut Svanholm
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Human Action&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Ludwig von Mises (1949)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Socialism: An Economic and Sociological Analysis&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Ludwig von Mises (1922)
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
