"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Code2,
  BookOpen,
  Blocks,
  Share2,
  RotateCcw,
  FileCode,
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
import AccordionQA from "@/components/recap-kit/AccordionQA";
import BitcoinCoreFileMap, { type FileEntry } from "@/components/recap-kit/BitcoinCoreFileMap";
import ContributionFlow from "@/components/recap-kit/ContributionFlow";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "6-protocolo-bitcoin";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "source-first", label: "Usa la Fuente" },
  { id: "bitcoin-core", label: "Bitcoin Core" },
  { id: "bips", label: "BIPs" },
  { id: "quiz-1", label: "Quiz 1" },
  { id: "documentation", label: "Documentación" },
  { id: "entry-points", label: "Puntos de Entrada" },
  { id: "transactions", label: "Transacciones" },
  { id: "script-engine", label: "Motor de Script" },
  { id: "quiz-2", label: "Quiz 2" },
  { id: "blocks", label: "Bloques" },
  { id: "merkle", label: "Merkle Tree" },
  { id: "pow", label: "Proof of Work" },
  { id: "validation", label: "Validación" },
  { id: "utxo-set", label: "UTXO Set" },
  { id: "quiz-3", label: "Quiz 3" },
  { id: "p2p-network", label: "Red P2P" },
  { id: "mempool", label: "Mempool" },
  { id: "contribution", label: "Contribuir" },
  { id: "qa-session", label: "Q&A" },
  { id: "resources", label: "Recursos" },
];

const FILE_ENTRIES: FileEntry[] = [
  {
    path: "doc",
    label: "doc/",
    description: "Documentación. Empieza por productivity.md y developer-notes.md.",
    children: [
      { path: "doc/productivity", label: "productivity.md", description: "Guía de productividad para contribuir." },
      { path: "doc/developer-notes", label: "developer-notes.md", description: "Notas para desarrolladores." },
    ],
  },
  {
    path: "src",
    label: "src/",
    description: "Código fuente principal.",
    children: [
      { path: "src/bitcoin", label: "bitcoin.cpp", description: "Bucle principal del demonio. Muy raramente modificado." },
      { path: "src/init", label: "init.cpp", description: "Inicialización (~2,300 líneas). Config, red, cadena, bloques.", isImportant: true },
      {
        path: "src/kernel",
        label: "kernel/",
        description: "Núcleo del nodo.",
        children: [
          { path: "src/kernel/chainparams", label: "chainparams.cpp", description: "Parámetros mainnet, testnet, signet, regtest.", isImportant: true },
        ],
      },
      {
        path: "src/primitives",
        label: "primitives/",
        description: "Primitivas de datos.",
        children: [
          { path: "src/primitives/transaction", label: "transaction.h", description: "COutPoint, CTxIn, CTxOut, CTransaction.", isImportant: true },
          { path: "src/primitives/block", label: "block.h", description: "CBlockHeader (80 bytes), CBlockLocator." },
        ],
      },
      {
        path: "src/script",
        label: "script/",
        description: "Motor de scripts y opcodes.",
        children: [
          { path: "src/script/interpreter", label: "interpreter.cpp", description: "EvalScript. Código crítico: puede causar hard fork." },
        ],
      },
      { path: "src/validation", label: "validation.cpp", description: "AcceptToMemoryPool, CheckBlock, ConnectBlock.", isImportant: true },
      { path: "src/coins", label: "coins.cpp", description: "Caché UTXO, Chainstate." },
      { path: "src/consensus/merkle", label: "consensus/merkle.cpp", description: "ComputeMerkleRoot." },
      { path: "src/pow", label: "pow.cpp", description: "GetNextWorkRequired, CheckProofOfWork." },
      { path: "src/net", label: "net.cpp", description: "Capa baja P2P: sockets, CNode." },
      { path: "src/net_processing", label: "net_processing.cpp", description: "ProcessMessage, mensajes P2P." },
      { path: "src/txmempool", label: "txmempool.cpp", description: "Almacenamiento y orden por fee density." },
      { path: "src/node/miner", label: "node/miner.cpp", description: "CreateNewBlock para mineros." },
    ],
  },
];

export default function ProtocoloBitcoinPage() {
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
  const handleContributionComplete = () => handleSectionVisible("contribution");

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  const tabs = [
    { id: "tab-1", label: t("mc6.tab.philosophy"), icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: "tab-2", label: t("mc6.tab.structure"), icon: <FileCode className="h-3.5 w-3.5" /> },
    { id: "tab-3", label: t("mc6.tab.consensus"), icon: <Blocks className="h-3.5 w-3.5" /> },
    { id: "tab-4", label: t("mc6.tab.contribucion"), icon: <Share2 className="h-3.5 w-3.5" /> },
  ];

  const qaItems = [
    { question: t("mc6.qa.maintainer"), answer: t("mc6.qa.maintainer.a") },
    { question: t("mc6.qa.qualities"), answer: t("mc6.qa.qualities.a") },
    { question: t("mc6.qa.maintainer.remove"), answer: t("mc6.qa.maintainer.remove.a") },
    { question: t("mc6.qa.work.same"), answer: t("mc6.qa.work.same.a") },
    { question: t("mc6.qa.merge.rules"), answer: t("mc6.qa.merge.rules.a") },
    { question: t("mc6.qa.communication"), answer: t("mc6.qa.communication.a") },
    { question: t("mc6.qa.gui.qml"), answer: t("mc6.qa.gui.qml.a") },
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
            <Code2 className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc6.date")} · {t("mc6.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Protocolo Bitcoin:{" "}
            <span className="text-orange-500">
              Bitcoin Core y Contribuir
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc6.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc6.speaker")} · {t("mc6.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Bitcoin Core</Badge>
            <Badge variant="outline" className="text-xs">C++</Badge>
            <Badge variant="outline" className="text-xs">Protocolo</Badge>
            <Badge variant="outline" className="text-xs">Contribuir</Badge>
            <Badge variant="outline" className="text-xs">BIPs</Badge>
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

      {/* ==================== TAB 1: FILOSOFÍA ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "intro",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.intro.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.intro.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground mb-1">Esquema</p>
                    <p className="text-xs text-muted-foreground">{t("mc6.intro.outline")}</p>
                  </div>
                  <CheckpointNode label={t("mc6.intro.title")} completed={completed.includes("intro")} />
                </div>
              ),
            },
            {
              id: "source-first",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 text-sm font-bold">
                      1
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc6.source.title")}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.source.desc")}
                  </p>
                  <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc6.source.principle")}</p>
                  </div>
                  <FlashCard
                    front={t("mc6.fc.source.front")}
                    back={t("mc6.fc.source.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc6.source.title")} completed={completed.includes("source-first")} />
                </div>
              ),
            },
            {
              id: "bitcoin-core",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 text-sm font-bold">
                      2
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc6.core.title")}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.core.desc")}
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold">{t("mc6.core.lang")}</p>
                    <p className="text-xs text-muted-foreground">{t("mc6.core.code")}</p>
                  </div>
                  <CheckpointNode label={t("mc6.core.title")} completed={completed.includes("bitcoin-core")} />
                </div>
              ),
            },
            {
              id: "bips",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 text-sm font-bold">
                      3
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc6.bips.title")}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.bips.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">{t("mc6.bips.essential")}</p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-xs font-semibold text-destructive">{t("mc6.bips.number")}</p>
                    </div>
                  </div>
                  <FlashCard
                    front={t("mc6.fc.bips.front")}
                    back={t("mc6.fc.bips.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc6.bips.title")} completed={completed.includes("bips")} />
                </div>
              ),
            },
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Filosofía</h3>
                  <MiniQuiz
                    question={t("mc6.quiz1.q")}
                    options={[
                      { label: "Abrir PRs con código nuevo inmediatamente", value: "a" },
                      { label: "Revisar las pull requests de otros primero", value: "b" },
                      { label: "Leer toda la documentación antes de hacer nada", value: "c" },
                      { label: "Forkear Bitcoin Core y hacer cambios localmente", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc6.quiz1.a")}
                    onCorrect={handleQuiz1}
                  />
                  <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: ESTRUCTURA ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "documentation",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.docs.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.docs.desc")}
                  </p>
                  <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 px-4 py-3 font-mono text-xs">
                    {t("mc6.docs.path")}
                  </div>
                  <CheckpointNode label={t("mc6.docs.title")} completed={completed.includes("documentation")} />
                </div>
              ),
            },
            {
              id: "entry-points",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.entry.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.entry.desc")}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("mc6.entry.chainparams")}</p>
                  <Link
                    href="/recaps/6-protocolo-bitcoin/file-map"
                    className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    {t("mc6.subpage.filemap")}
                  </Link>
                  <BitcoinCoreFileMap entries={FILE_ENTRIES} />
                  <CheckpointNode label={t("mc6.entry.title")} completed={completed.includes("entry-points")} />
                </div>
              ),
            },
            {
              id: "transactions",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.tx.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.tx.desc")}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc6.fc.ctxin.front")}
                      back={t("mc6.fc.ctxin.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc6.fc.init.front")}
                      back={t("mc6.fc.init.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>
                  <CheckpointNode label={t("mc6.tx.title")} completed={completed.includes("transactions")} />
                </div>
              ),
            },
            {
              id: "script-engine",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.tx.script")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.serialization.title")}: {t("mc6.serialization.desc")}
                  </p>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      EvalScript en interpreter.cpp: tocar este código puede crear un hard fork.
                    </p>
                  </div>
                  <CheckpointNode label="Motor de Script" completed={completed.includes("script-engine")} />
                </div>
              ),
            },
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Estructura</h3>
                  <MiniQuiz
                    question={t("mc6.quiz2.q")}
                    options={[
                      { label: "Porque es código legacy que nadie entiende", value: "a" },
                      { label: "Porque evalúa scripts; un bug puede causar hard fork o vulnerabilidades", value: "b" },
                      { label: "Porque está escrito en C antiguo", value: "c" },
                      { label: "Porque es el archivo más largo del proyecto", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc6.quiz2.a")}
                    onCorrect={handleQuiz2}
                  />
                  <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: CONSENSO ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "blocks",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.blocks.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.blocks.desc")}
                  </p>
                  <CheckpointNode label={t("mc6.blocks.title")} completed={completed.includes("blocks")} />
                </div>
              ),
            },
            {
              id: "merkle",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.merkle.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.merkle.desc")}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("mc6.merkle.how")}</p>
                  <Link
                    href="/recaps/6-protocolo-bitcoin/merkle-tree"
                    className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors"
                  >
                    <Blocks className="h-3.5 w-3.5" />
                    {t("mc6.subpage.merkle")}
                  </Link>
                  <MerkleTreeDemo
                    labels={{
                      title: t("mc6.merkle.demo.title"),
                      documents: t("mc6.merkle.demo.documents"),
                      hashOf: t("mc6.merkle.demo.hashOf"),
                      merkleRoot: t("mc6.merkle.demo.merkleRoot"),
                      rootExplanation: t("mc6.merkle.demo.rootExplanation"),
                      proofTitle: t("mc6.merkle.demo.proofTitle"),
                      proofExplanation: t("mc6.merkle.demo.proofExplanation"),
                      chainTitle: t("mc6.merkle.demo.chainTitle"),
                      chainExplanation: t("mc6.merkle.demo.chainExplanation"),
                      tapDoc: t("mc6.merkle.demo.tapDoc"),
                    }}
                  />
                  <CheckpointNode label={t("mc6.merkle.title")} completed={completed.includes("merkle")} />
                </div>
              ),
            },
            {
              id: "pow",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.pow.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.pow.desc")}
                  </p>
                  <CheckpointNode label={t("mc6.pow.title")} completed={completed.includes("pow")} />
                </div>
              ),
            },
            {
              id: "validation",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.validation.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.validation.desc")}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("mc6.validation.order")}</p>
                  <CheckpointNode label={t("mc6.validation.title")} completed={completed.includes("validation")} />
                </div>
              ),
            },
            {
              id: "utxo-set",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.utxo.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.utxo.desc")}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc6.fc.merkle.front")}
                      back={t("mc6.fc.merkle.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc6.fc.chainstate.front")}
                      back={t("mc6.fc.chainstate.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>
                  <CheckpointNode label={t("mc6.utxo.title")} completed={completed.includes("utxo-set")} />
                </div>
              ),
            },
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Consenso</h3>
                  <MiniQuiz
                    question={t("mc6.quiz3.q")}
                    options={[
                      { label: "CheckBlock es más rápido que ConnectBlock", value: "a" },
                      { label: "CheckBlock no requiere contexto; si falla evitas el trabajo pesado de ConnectBlock", value: "b" },
                      { label: "Porque Satoshi lo diseñó así", value: "c" },
                      { label: "ConnectBlock se ejecuta en paralelo", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc6.quiz3.a")}
                    onCorrect={handleQuiz3}
                  />
                  <CheckpointNode label="Quiz 3" completed={completed.includes("quiz-3")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 4: RED Y CONTRIBUCIÓN ==================== */}
      {activeTab === "tab-4" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "p2p-network",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.p2p.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.p2p.desc")}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("mc6.p2p.process")}</p>
                  <ConceptMap
                    nodes={[
                      { id: "net", label: "net.cpp", x: 100, y: 80, description: "Capa baja: sockets, CNode" },
                      { id: "proc", label: "net_processing.cpp", x: 350, y: 80, description: "ProcessMessage, mensajes" },
                      { id: "msgs", label: "version, verack, getdata...", x: 225, y: 180, description: "Tipos de mensaje" },
                    ]}
                    edges={[
                      { from: "net", to: "proc", label: "conexión" },
                      { from: "proc", to: "msgs", label: "procesa" },
                    ]}
                    height={240}
                  />
                  <CheckpointNode label={t("mc6.p2p.title")} completed={completed.includes("p2p-network")} />
                </div>
              ),
            },
            {
              id: "mempool",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.mempool.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.mempool.desc")}
                  </p>
                  <p className="text-xs text-muted-foreground">{t("mc6.mempool.block")}</p>
                  <CheckpointNode label={t("mc6.mempool.title")} completed={completed.includes("mempool")} />
                </div>
              ),
            },
            {
              id: "contribution",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.contribution.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.contribution.desc")}
                  </p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400">{t("mc6.contribution.irc")}</p>
                    <p className="text-xs text-muted-foreground">{t("mc6.contribution.ai")}</p>
                    <p className="text-xs italic text-muted-foreground">{t("mc6.contribution.humble")}</p>
                  </div>
                  <Link
                    href="/recaps/6-protocolo-bitcoin/contribuir"
                    className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    {t("mc6.subpage.contribuir")}
                  </Link>
                  <ContributionFlow
                    labels={{
                      step1: t("mc6.contrib.step1"),
                      step1Desc: t("mc6.contrib.step1.desc"),
                      step2: t("mc6.contrib.step2"),
                      step2Desc: t("mc6.contrib.step2.desc"),
                      step3: t("mc6.contrib.step3"),
                      step3Desc: t("mc6.contrib.step3.desc"),
                      step4: t("mc6.contrib.step4"),
                      step4Desc: t("mc6.contrib.step4.desc"),
                      step5: t("mc6.contrib.step5"),
                      step5Desc: t("mc6.contrib.step5.desc"),
                      nextStep: t("mc6.contrib.nextStep"),
                      reset: t("mc6.contrib.reset"),
                    }}
                    onComplete={handleContributionComplete}
                  />
                  <CheckpointNode label={t("mc6.contribution.title")} completed={completed.includes("contribution")} />
                </div>
              ),
            },
            {
              id: "qa-session",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.qa.title")}
                  </h2>
                  <AccordionQA items={qaItems} />
                  <CheckpointNode label={t("mc6.qa.title")} completed={completed.includes("qa-session")} />
                </div>
              ),
            },
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc6.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc6.resources.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">doc/productivity.md</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">Guía de productividad</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">doc/developer-notes.md</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">Notas para desarrolladores</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Repositorio BIPs</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">github.com/bitcoin/bips</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Bitcoin Stack Exchange</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">bitcoin.stackexchange.com</p>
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
