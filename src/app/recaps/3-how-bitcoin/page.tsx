"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldAlert,
  KeyRound,
  Banknote,
  RotateCcw,
  Eye,
  EyeOff,
  Mail,
  AlertTriangle,
  Users,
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
import CipherDemo from "@/components/recap-kit/CipherDemo";
import KeyPairDemo from "@/components/recap-kit/KeyPairDemo";
import EcashFlow from "@/components/recap-kit/EcashFlow";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "3-how-bitcoin";

const SECTIONS = [
  // Tab 1
  { id: "intro", label: "Intro" },
  { id: "virtualization", label: "Virtualization" },
  { id: "privacy", label: "Privacy" },
  { id: "quiz-1", label: "Quiz 1" },
  // Tab 2
  { id: "symmetric", label: "Symmetric" },
  { id: "cipher-demo", label: "Cipher Demo" },
  { id: "asymmetric", label: "Asymmetric" },
  { id: "keypair-demo", label: "KeyPair Demo" },
  { id: "quiz-2", label: "Quiz 2" },
  // Tab 3
  { id: "cypherpunk", label: "Cypherpunk" },
  { id: "ecash", label: "eCash" },
  { id: "ecash-demo", label: "eCash Demo" },
  { id: "utxo", label: "UTXO" },
  { id: "quiz-3", label: "Quiz 3" },
  { id: "resources", label: "Resources" },
];

export default function HowBitcoinPage() {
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

  const handleQuiz1Correct = () => handleSectionVisible("quiz-1");
  const handleQuiz2Correct = () => handleSectionVisible("quiz-2");
  const handleQuiz3Correct = () => handleSectionVisible("quiz-3");
  const handleKeyPairComplete = () => handleSectionVisible("keypair-demo");
  const handleEcashComplete = () => handleSectionVisible("ecash-demo");

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  const tabs = [
    {
      id: "tab-1",
      label: t("mc3.tab.virtualization"),
      icon: <Eye className="h-3.5 w-3.5" />,
    },
    {
      id: "tab-2",
      label: t("mc3.tab.crypto"),
      icon: <KeyRound className="h-3.5 w-3.5" />,
    },
    {
      id: "tab-3",
      label: t("mc3.tab.ecash"),
      icon: <Banknote className="h-3.5 w-3.5" />,
    },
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
            <KeyRound className="h-4 w-4 text-cyan-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc3.date")} · {t("mc3.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            How Bitcoin:{" "}
            <span className="text-cyan-500">
              {t("mc3.title").replace("How Bitcoin: ", "").replace("Cómo Bitcoin: ", "")}
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc3.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc3.speaker")} · {t("mc3.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Cryptography</Badge>
            <Badge variant="outline" className="text-xs">Privacy</Badge>
            <Badge variant="outline" className="text-xs">eCash</Badge>
            <Badge variant="outline" className="text-xs">UTXO</Badge>
            <Badge variant="outline" className="text-xs">Cypherpunks</Badge>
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

      {/* ==================== TAB 1: VIRTUALIZATION & PRIVACY ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            /* ───────── INTRO ───────── */
            {
              id: "intro",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc3.intro.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.intro.desc")}
                  </p>

                  <ConceptMap
                    nodes={[
                      { id: "collect", label: "Collectibles", x: 100, y: 50, description: t("mc3.devirtual.step3.desc") },
                      { id: "coins", label: "Coins", x: 250, y: 120, description: "Physical object + certified information (stamp)" },
                      { id: "notes", label: "Banknotes", x: 400, y: 190, description: "Paper representing virtual debt (bearer instrument)" },
                      { id: "digital", label: "Digital Credit", x: 550, y: 260, description: "Pure information, no physical counterpart, tied to identity" },
                      { id: "bitcoin", label: "Bitcoin?", x: 100, y: 260, description: "De-virtualized digital money: scarce, bearer, private" },
                    ]}
                    edges={[
                      { from: "collect", to: "coins", label: "mint trust" },
                      { from: "coins", to: "notes", label: "paper trust" },
                      { from: "notes", to: "digital", label: "identity trust" },
                      { from: "digital", to: "bitcoin", label: "de-virtualize" },
                      { from: "bitcoin", to: "collect", label: "digital gold" },
                    ]}
                    height={320}
                  />

                  <CheckpointNode
                    label={t("mc3.intro.title")}
                    completed={completed.includes("intro")}
                  />
                </div>
              ),
            },

            /* ───────── VIRTUALIZATION ───────── */
            {
              id: "virtualization",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      1
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.devirtual.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.devirtual.desc")}
                  </p>

                  {/* De-virtualization steps */}
                  <div className="space-y-3">
                    {[
                      { step: "1", name: t("mc3.devirtual.step1"), desc: t("mc3.devirtual.step1.desc"), color: "text-primary" },
                      { step: "2", name: t("mc3.devirtual.step2"), desc: t("mc3.devirtual.step2.desc"), color: "text-amber-500" },
                      { step: "3", name: t("mc3.devirtual.step3"), desc: t("mc3.devirtual.step3.desc"), color: "text-cyan-500" },
                    ].map((item, i) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3"
                      >
                        <div
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-[10px] font-bold ${item.color}`}
                        >
                          {item.step}
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${item.color}`}>
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc3.fc.virtualization.front")}
                      back={t("mc3.fc.virtualization.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc3.fc.devirtualization.front")}
                      back={t("mc3.fc.devirtualization.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>

                  <CheckpointNode
                    label={t("mc3.devirtual.title")}
                    completed={completed.includes("virtualization")}
                  />
                </div>
              ),
            },

            /* ───────── PRIVACY ───────── */
            {
              id: "privacy",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-sm font-bold">
                      <ShieldAlert className="h-4 w-4" />
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.privacy.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.privacy.desc")}
                  </p>

                  <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-5">
                    <p className="text-xs italic leading-relaxed text-muted-foreground">
                      {t("mc3.privacy.quote")}
                    </p>
                    <p className="mt-2 text-[10px] text-destructive/70">
                      — Giacomo Zucco
                    </p>
                  </div>

                  {/* Exclusion */}
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-muted-foreground" />
                      {t("mc3.exclusion.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.exclusion.desc")}
                    </p>
                  </div>

                  {/* KYC Attacks */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc3.attacks.title")}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.attacks.desc")}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                      <Mail className="h-4 w-4 text-destructive mb-2" />
                      <p className="text-xs font-semibold text-foreground">
                        {t("mc3.attack.phishing")}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {t("mc3.attack.phishing.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                      <AlertTriangle className="h-4 w-4 text-destructive mb-2" />
                      <p className="text-xs font-semibold text-foreground">
                        {t("mc3.attack.blackmail")}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {t("mc3.attack.blackmail.desc")}
                      </p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                      <EyeOff className="h-4 w-4 text-destructive mb-2" />
                      <p className="text-xs font-semibold text-foreground">
                        {t("mc3.attack.kidnapping")}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {t("mc3.attack.kidnapping.desc")}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-muted-foreground/10 bg-secondary/30 p-5">
                    <p className="text-xs italic leading-relaxed text-muted-foreground">
                      {t("mc3.surveillance.quote")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc3.privacy.title")}
                    completed={completed.includes("privacy")}
                  />
                </div>
              ),
            },

            /* ───────── QUIZ 1 ───────── */
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Privacy
                  </h3>
                  <MiniQuiz
                    question={t("mc3.quiz1.q")}
                    options={[
                      { label: "Transactions are slower and more expensive", value: "a" },
                      { label: "It enables censorship, confiscation, surveillance and financial exclusion", value: "b" },
                      { label: "It makes Bitcoin mining less profitable", value: "c" },
                      { label: "It causes network congestion", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc3.quiz1.a")}
                    onCorrect={handleQuiz1Correct}
                  />
                  <CheckpointNode
                    label="Quiz 1"
                    completed={completed.includes("quiz-1")}
                  />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: CRYPTOGRAPHY ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            /* ───────── SYMMETRIC ───────── */
            {
              id: "symmetric",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                      1
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.symmetric.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.symmetric.desc")}
                  </p>

                  <FlashCard
                    front={t("mc3.fc.symmetric.front")}
                    back={t("mc3.fc.symmetric.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc3.symmetric.problem")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.symmetric.problem.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc3.symmetric.title")}
                    completed={completed.includes("symmetric")}
                  />
                </div>
              ),
            },

            /* ───────── CIPHER DEMO ───────── */
            {
              id: "cipher-demo",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc3.caesar.title")}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.caesar.desc")}
                  </p>

                  <CipherDemo
                    labels={{
                      title: t("mc3.cipher.title"),
                      inputLabel: t("mc3.cipher.input"),
                      keyLabel: t("mc3.cipher.key"),
                      outputLabel: t("mc3.cipher.output"),
                      encryptBtn: t("mc3.cipher.encrypt"),
                      decryptBtn: t("mc3.cipher.decrypt"),
                      placeholder: t("mc3.cipher.placeholder"),
                      explanation: t("mc3.cipher.explanation"),
                      limitation: t("mc3.cipher.limitation"),
                    }}
                  />

                  <CheckpointNode
                    label={t("mc3.caesar.title")}
                    completed={completed.includes("cipher-demo")}
                  />
                </div>
              ),
            },

            /* ───────── ASYMMETRIC ───────── */
            {
              id: "asymmetric",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      2
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.asymmetric.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.asymmetric.desc")}
                  </p>

                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-cyan-500">
                      {t("mc3.asymmetric.advantage")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.asymmetric.advantage.desc")}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc3.fc.asymmetric.front")}
                      back={t("mc3.fc.asymmetric.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc3.fc.signature.front")}
                      back={t("mc3.fc.signature.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>

                  {/* Signing section */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {t("mc3.signing.title")}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t("mc3.signing.desc")}
                    </p>
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                      <p className="text-xs italic leading-relaxed text-muted-foreground">
                        {t("mc3.signing.analogy")}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground/70">
                      {t("mc3.signing.security")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc3.asymmetric.title")}
                    completed={completed.includes("asymmetric")}
                  />
                </div>
              ),
            },

            /* ───────── KEYPAIR DEMO ───────── */
            {
              id: "keypair-demo",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc3.keypair.title")}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.asymmetric.desc")}
                  </p>

                  <KeyPairDemo
                    labels={{
                      title: t("mc3.keypair.title"),
                      generateKeys: t("mc3.keypair.generate"),
                      privateKey: t("mc3.keypair.private"),
                      publicKey: t("mc3.keypair.public"),
                      modeEncrypt: t("mc3.keypair.modeEncrypt"),
                      modeSign: t("mc3.keypair.modeSign"),
                      encStep1: t("mc3.keypair.encStep1"),
                      encStep2: t("mc3.keypair.encStep2"),
                      encStep3: t("mc3.keypair.encStep3"),
                      encStep4: t("mc3.keypair.encStep4"),
                      sigStep1: t("mc3.keypair.sigStep1"),
                      sigStep2: t("mc3.keypair.sigStep2"),
                      sigStep3: t("mc3.keypair.sigStep3"),
                      sigStep4: t("mc3.keypair.sigStep4"),
                      nextStep: t("mc3.keypair.next"),
                      reset: t("mc3.keypair.reset"),
                      encryptSummary: t("mc3.keypair.encSummary"),
                      signSummary: t("mc3.keypair.sigSummary"),
                    }}
                    onComplete={handleKeyPairComplete}
                  />

                  <CheckpointNode
                    label={t("mc3.keypair.title")}
                    completed={completed.includes("keypair-demo")}
                  />
                </div>
              ),
            },

            /* ───────── QUIZ 2 ───────── */
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: Cryptography
                  </h3>
                  <MiniQuiz
                    question={t("mc3.quiz2.q")}
                    options={[
                      { label: "Symmetric is faster, asymmetric is slower", value: "a" },
                      { label: "Symmetric uses one shared key (needs secure channel); asymmetric uses two keys (no secure channel needed)", value: "b" },
                      { label: "Symmetric is for signing, asymmetric is for encrypting", value: "c" },
                      { label: "There is no practical difference", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc3.quiz2.a")}
                    onCorrect={handleQuiz2Correct}
                  />
                  <CheckpointNode
                    label="Quiz 2"
                    completed={completed.includes("quiz-2")}
                  />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: ECASH & UTXO ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            /* ───────── CYPHERPUNK ───────── */
            {
              id: "cypherpunk",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500 text-sm font-bold">
                      1
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.cypherpunk.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.cypherpunk.desc")}
                  </p>

                  <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-purple-500">
                      {t("mc3.cypherpunk.market")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.cypherpunk.market.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc3.cypherpunk.title")}
                    completed={completed.includes("cypherpunk")}
                  />
                </div>
              ),
            },

            /* ───────── ECASH ───────── */
            {
              id: "ecash",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                      2
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.ecash.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.ecash.desc")}
                  </p>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc3.fc.ecash.front")}
                      back={t("mc3.fc.ecash.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc3.fc.doublespend.front")}
                      back={t("mc3.fc.doublespend.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>

                  {/* Blind Signatures */}
                  <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                    <p className="text-xs font-semibold text-amber-500">
                      {t("mc3.ecash.blindsig")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.ecash.blindsig.desc")}
                    </p>
                  </div>

                  {/* e-Gold */}
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold text-destructive">
                      {t("mc3.egold.title")}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {t("mc3.egold.desc")}
                    </p>
                  </div>

                  <CheckpointNode
                    label={t("mc3.ecash.title")}
                    completed={completed.includes("ecash")}
                  />
                </div>
              ),
            },

            /* ───────── ECASH DEMO ───────── */
            {
              id: "ecash-demo",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {t("mc3.ecash.flow.title")}
                  </h3>

                  <EcashFlow
                    labels={{
                      title: t("mc3.ecash.flow.title"),
                      step0: t("mc3.ecash.flow.step0"),
                      step0Desc: t("mc3.ecash.flow.step0.desc"),
                      step1: t("mc3.ecash.flow.step1"),
                      step1Desc: t("mc3.ecash.flow.step1.desc"),
                      step2: t("mc3.ecash.flow.step2"),
                      step2Desc: t("mc3.ecash.flow.step2.desc"),
                      step3: t("mc3.ecash.flow.step3"),
                      step3Desc: t("mc3.ecash.flow.step3.desc"),
                      step4: t("mc3.ecash.flow.step4"),
                      step4Desc: t("mc3.ecash.flow.step4.desc"),
                      step5: t("mc3.ecash.flow.step5"),
                      step5Desc: t("mc3.ecash.flow.step5.desc"),
                      nextStep: t("mc3.ecash.flow.next"),
                      reset: t("mc3.ecash.flow.reset"),
                      doubleSpendAlert: t("mc3.ecash.flow.doubleSpend"),
                      centralPointFailure: t("mc3.ecash.flow.centralPoint"),
                    }}
                    onComplete={handleEcashComplete}
                  />

                  <CheckpointNode
                    label={t("mc3.ecash.flow.title")}
                    completed={completed.includes("ecash-demo")}
                  />
                </div>
              ),
            },

            /* ───────── UTXO ───────── */
            {
              id: "utxo",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      3
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc3.utxo.title")}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.utxo.desc")}
                  </p>

                  <FlashCard
                    front={t("mc3.fc.utxo.front")}
                    back={t("mc3.fc.utxo.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />

                  {/* Accounts vs UTXO */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">
                      {t("mc3.utxo.vs.title")}
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                        <p className="text-xs font-semibold text-destructive">
                          {t("mc3.utxo.accounts")}
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {t("mc3.utxo.accounts.desc")}
                        </p>
                        <div className="mt-3 rounded-md border border-destructive/10 bg-card/50 px-3 py-2 font-mono text-[10px] text-muted-foreground">
                          <p>Account: Alice</p>
                          <p>Balance: 1.5 BTC</p>
                          <p className="text-destructive/60">← linked to identity</p>
                        </div>
                      </div>
                      <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4">
                        <p className="text-xs font-semibold text-cyan-500">
                          {t("mc3.utxo.bills")}
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {t("mc3.utxo.bills.desc")}
                        </p>
                        <div className="mt-3 space-y-1">
                          <div className="rounded-md border border-cyan-500/10 bg-card/50 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
                            UTXO₁: 0.8 BTC → addr_x7k…
                          </div>
                          <div className="rounded-md border border-cyan-500/10 bg-card/50 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
                            UTXO₂: 0.5 BTC → addr_m3p…
                          </div>
                          <div className="rounded-md border border-cyan-500/10 bg-card/50 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
                            UTXO₃: 0.2 BTC → addr_q9z…
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CheckpointNode
                    label={t("mc3.utxo.title")}
                    completed={completed.includes("utxo")}
                  />
                </div>
              ),
            },

            /* ───────── QUIZ 3 ───────── */
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">
                    Checkpoint: eCash & UTXO
                  </h3>
                  <MiniQuiz
                    question={t("mc3.quiz3.q")}
                    options={[
                      { label: "The cryptography wasn't strong enough", value: "a" },
                      { label: "It depended on a centralized issuer — a single point of failure that could be censored or refuse to cooperate", value: "b" },
                      { label: "Nobody was interested in digital cash", value: "c" },
                      { label: "It was too slow for real-time payments", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc3.quiz3.a")}
                    onCorrect={handleQuiz3Correct}
                  />
                  <CheckpointNode
                    label="Quiz 3"
                    completed={completed.includes("quiz-3")}
                  />
                </div>
              ),
            },

            /* ───────── RESOURCES ───────── */
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc3.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc3.resources.desc")}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;The Crypto Anarchist Manifesto&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Timothy C. May (1988)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;A Cypherpunk&apos;s Manifesto&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Eric Hughes (1993)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Blind Signatures for Untraceable Payments&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        David Chaum (1982)
                      </p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">
                        &quot;Bitcoin: A Peer-to-Peer Electronic Cash System&quot;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        Satoshi Nakamoto (2008)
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
