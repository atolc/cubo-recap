"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Zap,
  Network,
  Route,
  Layers,
  RotateCcw,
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
import AccordionQA from "@/components/recap-kit/AccordionQA";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "8-lightning-protocol";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "layers", label: "Segunda Capa" },
  { id: "quiz-1", label: "Quiz 1" },
  { id: "channel-open", label: "Apertura Canal" },
  { id: "channel-state", label: "Estados" },
  { id: "channel-security", label: "Seguridad" },
  { id: "quiz-2", label: "Quiz 2" },
  { id: "routing", label: "Enrutamiento" },
  { id: "htlc", label: "HTLC" },
  { id: "onion", label: "Onion Routing" },
  { id: "liquidity", label: "Liquidez" },
  { id: "submarine", label: "Submarine Swaps" },
  { id: "quiz-3", label: "Quiz 3" },
  { id: "ux", label: "UX" },
  { id: "arc", label: "ARC" },
  { id: "taproot", label: "Taproot Assets" },
  { id: "l402", label: "L402s" },
  { id: "quiz-4", label: "Quiz 4" },
  { id: "qa-session", label: "Q&A" },
  { id: "resources", label: "Recursos" },
];

export default function LightningProtocolPage() {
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

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  const tabs = [
    { id: "tab-1", label: t("mc8.tab.scalability"), icon: <Zap className="h-3.5 w-3.5" /> },
    { id: "tab-2", label: t("mc8.tab.channels"), icon: <Network className="h-3.5 w-3.5" /> },
    { id: "tab-3", label: t("mc8.tab.routing"), icon: <Route className="h-3.5 w-3.5" /> },
    { id: "tab-4", label: t("mc8.tab.advanced"), icon: <Layers className="h-3.5 w-3.5" /> },
  ];

  const qaItems = [
    { question: t("mc8.qa.agent.q"), answer: t("mc8.qa.agent.a") },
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
            <Zap className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc8.date")} · {t("mc8.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Protocolo Lightning:{" "}
            <span className="text-amber-500">
              Canales, HTLCs y Segunda Capa
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc8.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc8.speaker")} · {t("mc8.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Lightning</Badge>
            <Badge variant="outline" className="text-xs">HTLC</Badge>
            <Badge variant="outline" className="text-xs">Canales</Badge>
            <Badge variant="outline" className="text-xs">Liquidez</Badge>
            <Badge variant="outline" className="text-xs">L402</Badge>
          </div>
        </motion.div>
      </div>

      <ProgressCheckpoint
        sections={SECTIONS}
        completedSections={completed}
        progressLabel={t("progress.label")}
      />

      <Separator className="opacity-50" />

      <TabNav tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ==================== TAB 1: ESCALABILIDAD ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "intro",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.intro.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.intro.desc")}
                  </p>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.intro.tps")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.intro.title")} completed={completed.includes("intro")} />
                </div>
              ),
            },
            {
              id: "layers",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.layers.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.layers.desc")}
                  </p>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc8.layers.scale")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.layers.title")} completed={completed.includes("layers")} />
                </div>
              ),
            },
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Escalabilidad</h3>
                  <MiniQuiz
                    question={t("mc8.quiz1.q")}
                    options={[
                      { label: "Porque Lightning usa menos recursos que Bitcoin", value: "a" },
                      { label: "Cuantos más nodos y canales, más liquidez y rutas. Más uso = más rápido y barato", value: "b" },
                      { label: "Porque Lightning no está en la blockchain", value: "c" },
                      { label: "Porque Lightning tiene comisiones más altas", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc8.quiz1.a")}
                    onCorrect={handleQuiz1}
                  />
                  <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: CANALES DE PAGO ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "channel-open",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.channel.open.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.channel.open.desc")}
                  </p>
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.channel.refund")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.channel.open.title")} completed={completed.includes("channel-open")} />
                </div>
              ),
            },
            {
              id: "channel-state",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.channel.state.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.channel.state.desc")}
                  </p>
                  <CheckpointNode label={t("mc8.channel.state.title")} completed={completed.includes("channel-state")} />
                </div>
              ),
            },
            {
              id: "channel-security",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.channel.security.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.channel.security.desc")}
                  </p>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.channel.security.race")}</p>
                  </div>
                  <FlashCard
                    front={t("mc8.fc.channel.front")}
                    back={t("mc8.fc.channel.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.channel.security.title")} completed={completed.includes("channel-security")} />
                </div>
              ),
            },
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Canales</h3>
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
                    onCorrect={handleQuiz2}
                  />
                  <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: ENRUTAMIENTO Y LIQUIDEZ ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "routing",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.routing.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.routing.desc")}
                  </p>
                  <CheckpointNode label={t("mc8.routing.title")} completed={completed.includes("routing")} />
                </div>
              ),
            },
            {
              id: "htlc",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.htlc.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.htlc.desc")}
                  </p>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc8.htlc.atom")}</p>
                  </div>
                  <ConceptMap
                    nodes={[
                      { id: "carol", label: "Carolina", x: 80, y: 60, description: "Crea secreto, hashea, incluye en factura" },
                      { id: "bob", label: "Bob", x: 280, y: 60, description: "Recibe pre-imagen, reclamar HTLC con Alicia" },
                      { id: "alice", label: "Alicia", x: 180, y: 180, description: "Escanea factura, pago a través de Bob" },
                    ]}
                    edges={[
                      { from: "alice", to: "bob", label: "HTLC" },
                      { from: "bob", to: "carol", label: "HTLC" },
                      { from: "carol", to: "bob", label: "pre-imagen" },
                    ]}
                    height={240}
                  />
                  <FlashCard
                    front={t("mc8.fc.htlc.front")}
                    back={t("mc8.fc.htlc.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.htlc.title")} completed={completed.includes("htlc")} />
                </div>
              ),
            },
            {
              id: "onion",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.onion.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.onion.desc")}
                  </p>
                  <FlashCard
                    front={t("mc8.fc.onion.front")}
                    back={t("mc8.fc.onion.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.onion.title")} completed={completed.includes("onion")} />
                </div>
              ),
            },
            {
              id: "liquidity",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.liquidity.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.liquidity.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.liquidity.gossip")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.liquidity.title")} completed={completed.includes("liquidity")} />
                </div>
              ),
            },
            {
              id: "submarine",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.submarine.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.submarine.desc")}
                  </p>
                  <FlashCard
                    front={t("mc8.fc.submarine.front")}
                    back={t("mc8.fc.submarine.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.submarine.title")} completed={completed.includes("submarine")} />
                </div>
              ),
            },
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Enrutamiento</h3>
                  <MiniQuiz
                    question={t("mc8.quiz3.q")}
                    options={[
                      { label: "Porque Gossip no transmite balances", value: "a" },
                      { label: "Por privacidad. Gossip da capacidad total, no saldos", value: "b" },
                      { label: "Porque los nodos no comparten esa información", value: "c" },
                      { label: "Por limitaciones del protocolo", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc8.quiz3.a")}
                    onCorrect={handleQuiz3}
                  />
                  <CheckpointNode label="Quiz 3" completed={completed.includes("quiz-3")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 4: AVANZADO ==================== */}
      {activeTab === "tab-4" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "ux",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.ux.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.ux.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.ux.challenges")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.ux.title")} completed={completed.includes("ux")} />
                </div>
              ),
            },
            {
              id: "arc",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.arc.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.arc.desc")}
                  </p>
                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc8.arc.future")}</p>
                  </div>
                  <CheckpointNode label={t("mc8.arc.title")} completed={completed.includes("arc")} />
                </div>
              ),
            },
            {
              id: "taproot",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.taproot.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.taproot.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Ley de Gresham</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.taproot.gresham")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Unidad de cuenta</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.taproot.unit")}</p>
                    </div>
                  </div>
                  <FlashCard
                    front={t("mc8.fc.taproot.front")}
                    back={t("mc8.fc.taproot.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.taproot.title")} completed={completed.includes("taproot")} />
                </div>
              ),
            },
            {
              id: "l402",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.l402.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.l402.desc")}
                  </p>
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.l402.advantages")}</p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc8.l402.x42")}</p>
                  </div>
                  <FlashCard
                    front={t("mc8.fc.l402.front")}
                    back={t("mc8.fc.l402.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc8.l402.title")} completed={completed.includes("l402")} />
                </div>
              ),
            },
            {
              id: "quiz-4",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Avanzado</h3>
                  <MiniQuiz
                    question={t("mc8.quiz4.q")}
                    options={[
                      { label: "Porque las stablecoins son más populares que Bitcoin", value: "a" },
                      { label: "Ley de Gresham: permite gastar la unidad de menor valor. Bob recibe unidad estable", value: "b" },
                      { label: "Porque reduce la volatilidad de Bitcoin", value: "c" },
                      { label: "Porque las stablecoins no requieren canales", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc8.quiz4.a")}
                    onCorrect={handleQuiz4}
                  />
                  <CheckpointNode label="Quiz 4" completed={completed.includes("quiz-4")} />
                </div>
              ),
            },
            {
              id: "qa-session",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.qa.title")}
                  </h2>
                  <AccordionQA items={qaItems} />
                  <CheckpointNode label={t("mc8.qa.title")} completed={completed.includes("qa-session")} />
                </div>
              ),
            },
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc8.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc8.resources.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Elle Mouton</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.resources.elle")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Lightning Labs</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.resources.docs")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Lightning Terminal</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.resources.terminal")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Aperture</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc8.resources.aperture")}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("recap.completed")} completed={completed.includes("resources")} active />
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
