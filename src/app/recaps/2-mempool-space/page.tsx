"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, RotateCcw, Globe, Server, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import ScrollyTeller from "@/components/recap-kit/ScrollyTeller";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import AcceleratorDemo from "@/components/recap-kit/AcceleratorDemo";
import AccordionQA from "@/components/recap-kit/AccordionQA";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "2-mempool-space";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "blockspace", label: "Block Space" },
  { id: "growth", label: "Growth" },
  { id: "quiz-1", label: "Quiz 1" },
  { id: "accelerator", label: "Accelerator" },
  { id: "phases", label: "Phases" },
  { id: "accelerator-demo", label: "Demo" },
  { id: "elsalvador", label: "El Salvador" },
  { id: "quiz-2", label: "Quiz 2" },
  { id: "qa", label: "Q&A" },
  { id: "resources", label: "Resources" },
];

export default function MempoolSpacePage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved && saved.completedSections.length > 0) {
      setCompleted(saved.completedSections);
    }
  }, []);

  const handleReset = () => {
    resetProgress();
    setCompleted([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionVisible = useCallback((sectionId: string) => {
    setCompleted((prev) => {
      if (prev.includes(sectionId)) return prev;
      markSectionComplete(SLUG, sectionId);
      return [...prev, sectionId];
    });
  }, []);

  const handleQuiz1Correct = () => handleSectionVisible("quiz-1");
  const handleQuiz2Correct = () => handleSectionVisible("quiz-2");
  const handleAcceleratorDemo = () => handleSectionVisible("accelerator-demo");

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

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
            <Zap className="h-4 w-4 text-purple-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc2.date")} · {t("mc2.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Mempool.space:{" "}
            <span className="text-purple-500">{t("mc2.title").split("Mempool.space")[1] || t("mc2.title")}</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc2.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc2.speaker")} · {t("mc2.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Mempool</Badge>
            <Badge variant="outline" className="text-xs">Block Space</Badge>
            <Badge variant="outline" className="text-xs">Mining</Badge>
            <Badge variant="outline" className="text-xs">El Salvador</Badge>
          </div>
        </motion.div>
      </div>

      {/* Progress */}
      <ProgressCheckpoint sections={SECTIONS} completedSections={completed} progressLabel={t("progress.label")} />

      <Separator className="opacity-50" />

      {/* ==================== SCROLLY CONTENT ==================== */}
      <ScrollyTeller
        onSectionVisible={handleSectionVisible}
        sections={[
          /* ───────── INTRO ───────── */
          {
            id: "intro",
            content: (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  {t("mc2.intro.title")}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.intro.desc")}
                </p>

                <ConceptMap
                  nodes={[
                    { id: "mempool", label: "Mempool.space", x: 300, y: 50, description: "Open source block explorer and mempool visualizer" },
                    { id: "opensource", label: "Open Source", x: 120, y: 150, description: "Free software, no tracking, no ads, no shitcoins" },
                    { id: "multilayer", label: "Multi-Layer", x: 480, y: 150, description: "Lightning, Liquid, and future L2 ecosystems" },
                    { id: "enterprise", label: "Enterprise", x: 120, y: 270, description: "Cash App, BitKey, Kraken, Gemini integrations" },
                    { id: "accelerator", label: "Accelerator", x: 480, y: 270, description: "The Uber model for Bitcoin mining" },
                    { id: "elsalvador", label: "El Salvador", x: 300, y: 350, description: "bitcoin.gov, Data Trust, CUBO+ hiring" },
                  ]}
                  edges={[
                    { from: "mempool", to: "opensource", label: "principles" },
                    { from: "mempool", to: "multilayer", label: "mission" },
                    { from: "mempool", to: "enterprise", label: "clients" },
                    { from: "mempool", to: "accelerator", label: "business" },
                    { from: "mempool", to: "elsalvador", label: "operations" },
                    { from: "enterprise", to: "elsalvador" },
                    { from: "accelerator", to: "multilayer" },
                  ]}
                  height={400}
                />

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-3 text-center">
                    <p className="text-lg font-bold text-foreground">2018</p>
                    <p className="text-[10px] text-muted-foreground">Hobby project by Soft Simon</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-3 text-center">
                    <p className="text-lg font-bold text-foreground">2019</p>
                    <p className="text-[10px] text-muted-foreground">Wiz + Simon co-found Open Source</p>
                  </div>
                  <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-3 text-center">
                    <p className="text-lg font-bold text-purple-500">2024+</p>
                    <p className="text-[10px] text-muted-foreground">Accelerator Era & El Salvador</p>
                  </div>
                </div>

                <CheckpointNode label={`${t("mc2.intro.title")}`} completed={completed.includes("intro")} />
              </div>
            ),
          },

          /* ───────── BLOCK SPACE MARKET ───────── */
          {
            id: "blockspace",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 text-sm font-bold">
                    1
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc2.blockspace.title")}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.blockspace.desc")}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FlashCard
                    front={t("mc2.fc.blockspace.front")}
                    back={t("mc2.fc.blockspace.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <FlashCard
                    front={t("mc2.fc.multilayer.front")}
                    back={t("mc2.fc.multilayer.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                </div>

                <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
                  <p className="text-xs italic leading-relaxed text-muted-foreground">
                    {t("mc2.blockspace.quote")}
                  </p>
                  <p className="mt-2 text-[10px] text-purple-500/70">— Wiz, Mempool.space</p>
                </div>

                <CheckpointNode label={t("mc2.blockspace.title")} completed={completed.includes("blockspace")} />
              </div>
            ),
          },

          /* ───────── GROWTH ───────── */
          {
            id: "growth",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                    2
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc2.growth.title")}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.growth.desc")}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                    <p className="text-xs font-semibold text-foreground">Node Distributions</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Umbrel, Start9, RaspiBlitz, RoninDojo</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                    <p className="text-xs font-semibold text-foreground">Enterprise Clients</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Cash App, BitKey, Kraken, Gemini</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                    <p className="text-xs font-semibold text-foreground">Liquid Explorer</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Block explorer for the Liquid sidechain</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                    <p className="text-xs font-semibold text-foreground">Bitcoin 2024</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Conference design based on Mempool visualizations</p>
                  </div>
                </div>

                <CheckpointNode label={t("mc2.growth.title")} completed={completed.includes("growth")} />
              </div>
            ),
          },

          /* ───────── QUIZ 1 ───────── */
          {
            id: "quiz-1",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Checkpoint: Block Space
                </h3>

                <MiniQuiz
                  question={t("mc2.quiz1.q")}
                  options={[
                    { label: "Mempool mines its own blocks with proprietary hardware", value: "a" },
                    { label: "Mempool acts as intermediary (Uber model) between users and mining pools, covering 85%+ of hashrate", value: "b" },
                    { label: "Mempool replaces the Bitcoin fee market entirely", value: "c" },
                    { label: "Users send transactions directly to mining pools", value: "d" },
                  ]}
                  correctValue="b"
                  explanation={t("mc2.quiz1.a")}
                  onCorrect={handleQuiz1Correct}
                />

                <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
              </div>
            ),
          },

          /* ───────── ACCELERATOR ───────── */
          {
            id: "accelerator",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 text-sm font-bold">
                    3
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc2.accelerator.title")}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.accelerator.desc")}
                </p>

                <FlashCard
                  front={t("mc2.fc.outofband.front")}
                  back={t("mc2.fc.outofband.back")}
                  frontLabel={t("flashcard.concept")}
                  backLabel={t("flashcard.definition")}
                />

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">Mechanism:</p>
                  <ol className="mt-2 space-y-1 text-xs text-muted-foreground list-decimal list-inside">
                    <li>User pays Mempool (via Lightning or card)</li>
                    <li>Mempool relays request to all partner pools</li>
                    <li>Pool adds transaction to block template (out-of-band data)</li>
                    <li>When a partner pool mines the block, the transaction confirms</li>
                  </ol>
                </div>

                <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
                  <p className="text-xs italic leading-relaxed text-muted-foreground">
                    {t("mc2.accelerator.quote")}
                  </p>
                  <p className="mt-2 text-[10px] text-purple-500/70">— Wiz</p>
                </div>

                <CheckpointNode label={t("mc2.accelerator.title")} completed={completed.includes("accelerator")} />
              </div>
            ),
          },

          /* ───────── MINING PHASES ───────── */
          {
            id: "phases",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {t("mc2.phases.title")}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.phases.desc")}
                </p>

                <div className="space-y-3">
                  {[
                    { phase: "1", name: t("mc2.phase1"), desc: t("mc2.phase1.desc"), color: "text-muted-foreground" },
                    { phase: "2", name: t("mc2.phase2"), desc: t("mc2.phase2.desc"), color: "text-blue-500" },
                    { phase: "3", name: t("mc2.phase3"), desc: t("mc2.phase3.desc"), color: "text-orange-500" },
                    { phase: "4", name: t("mc2.phase4"), desc: t("mc2.phase4.desc"), color: "text-purple-500" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.phase}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3"
                    >
                      <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold ${item.color}`}>
                        {item.phase}
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${item.color}`}>{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <CheckpointNode label={t("mc2.phases.title")} completed={completed.includes("phases")} />
              </div>
            ),
          },

          /* ───────── ACCELERATOR DEMO ───────── */
          {
            id: "accelerator-demo",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {t("mc2.acc.title")} — Demo
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Try the interactive accelerator simulation. Adjust network congestion and accelerate a stuck transaction using out-of-band fees.
                </p>

                <AcceleratorDemo
                  onAccelerate={handleAcceleratorDemo}
                  labels={{
                    title: t("mc2.acc.title"),
                    congestionLabel: t("mc2.acc.congestion"),
                    yourTx: t("mc2.acc.yourTx"),
                    status: t("mc2.acc.status"),
                    pending: t("mc2.acc.pending"),
                    waitTime: t("mc2.acc.waitTime"),
                    accelerateBtn: t("mc2.acc.btn"),
                    broadcasting: t("mc2.acc.broadcasting"),
                    accelerated: t("mc2.acc.accelerated"),
                    confirmed: t("mc2.acc.confirmed"),
                    confirmTime: t("mc2.acc.confirmTime"),
                    reset: t("mc2.acc.reset"),
                    inBand: t("mc2.acc.inBand"),
                    outOfBand: t("mc2.acc.outOfBand"),
                    inBandDesc: t("mc2.acc.inBandDesc"),
                    outOfBandDesc: t("mc2.acc.outOfBandDesc"),
                  }}
                />

                <CheckpointNode label="Accelerator Demo" completed={completed.includes("accelerator-demo")} />
              </div>
            ),
          },

          /* ───────── EL SALVADOR ───────── */
          {
            id: "elsalvador",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                    4
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc2.elsalvador.title")}
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.elsalvador.desc")}
                </p>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <Server className="h-4 w-4 text-cyan-500 mb-2" />
                    <p className="text-xs font-semibold text-foreground">Data Trust Center</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">7th global Mempool site</p>
                  </div>
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <Globe className="h-4 w-4 text-cyan-500 mb-2" />
                    <p className="text-xs font-semibold text-foreground">Mempool Holdings</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">Legal entity in El Salvador</p>
                  </div>
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <GraduationCap className="h-4 w-4 text-cyan-500 mb-2" />
                    <p className="text-xs font-semibold text-foreground">CUBO+ Graduates</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">Hiring & certificate integration</p>
                  </div>
                </div>

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">bitcoin.gov</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Custom Mempool instance for tracking El Salvador&apos;s national Bitcoin holdings and treasury transparency.
                  </p>
                </div>

                <CheckpointNode label={t("mc2.elsalvador.title")} completed={completed.includes("elsalvador")} />
              </div>
            ),
          },

          /* ───────── QUIZ 2 ───────── */
          {
            id: "quiz-2",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Checkpoint: Future of Fees
                </h3>

                <MiniQuiz
                  question={t("mc2.quiz2.q")}
                  options={[
                    { label: "Nothing changes, Bitcoin will always have cheap transactions", value: "a" },
                    { label: "Transaction fees must replace the subsidy to maintain security; base layer becomes expensive", value: "b" },
                    { label: "Miners will work for free to support the network", value: "c" },
                    { label: "A central authority will set transaction fees", value: "d" },
                  ]}
                  correctValue="b"
                  explanation={t("mc2.quiz2.a")}
                  onCorrect={handleQuiz2Correct}
                />

                <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
              </div>
            ),
          },

          /* ───────── Q&A ───────── */
          {
            id: "qa",
            content: (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  {t("mc2.qa.title")}
                </h2>

                <AccordionQA
                  items={[
                    { question: t("mc2.qa1.q"), answer: t("mc2.qa1.a") },
                    { question: t("mc2.qa2.q"), answer: t("mc2.qa2.a") },
                    { question: t("mc2.qa3.q"), answer: t("mc2.qa3.a") },
                  ]}
                />

                <CheckpointNode label={t("mc2.qa.title")} completed={completed.includes("qa")} />
              </div>
            ),
          },

          /* ───────── RESOURCES ───────── */
          {
            id: "resources",
            content: (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  {t("mc2.resources.title")}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("mc2.resources.desc")}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">Mempool.space</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">mempool.space — Open source block explorer</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">GitHub</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">github.com/mempool/mempool</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">bitcoin.gov</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">El Salvador national Bitcoin tracker</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">Mempool Accelerator</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">mempool.space/accelerator</p>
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
                    className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
                  >
                    {t("recap.complete")}
                  </button>
                )}
              </div>
            ),
          },
        ]}
      />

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
