"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Globe,
  Network,
  Route,
  Shield,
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

const SLUG = "7-internet-infrastructure";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "why", label: "Por qué Internet" },
  { id: "arpanet", label: "ARPANET" },
  { id: "circuit-packet", label: "Circuitos vs Paquetes" },
  { id: "cables", label: "Cables vs Satélites" },
  { id: "starlink", label: "Starlink" },
  { id: "quiz-1", label: "Quiz 1" },
  { id: "vocab", label: "Vocabulario ISP" },
  { id: "devices", label: "Dispositivos" },
  { id: "routing", label: "Enrutamiento" },
  { id: "asn", label: "AS y ASN" },
  { id: "quiz-2", label: "Quiz 2" },
  { id: "bgp", label: "BGP" },
  { id: "aspath", label: "AS Path" },
  { id: "economics", label: "Tránsito vs Peering" },
  { id: "quiz-3", label: "Quiz 3" },
  { id: "trust", label: "Confianza BGP" },
  { id: "incidents", label: "Incidentes" },
  { id: "defenses", label: "Defensas" },
  { id: "rpki", label: "RPKI" },
  { id: "selfhost", label: "Autoalojarse" },
  { id: "anycast", label: "Anycast" },
  { id: "manrs", label: "MANRS" },
  { id: "qa-session", label: "Q&A" },
  { id: "resources", label: "Recursos" },
];

export default function InternetInfrastructurePage() {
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
    { id: "tab-1", label: t("mc7.tab.origins"), icon: <Globe className="h-3.5 w-3.5" /> },
    { id: "tab-2", label: t("mc7.tab.fundamentals"), icon: <Network className="h-3.5 w-3.5" /> },
    { id: "tab-3", label: t("mc7.tab.bgp"), icon: <Route className="h-3.5 w-3.5" /> },
    { id: "tab-4", label: t("mc7.tab.security"), icon: <Shield className="h-3.5 w-3.5" /> },
  ];

  const qaItems = [
    { question: t("mc7.qa.satoshi.q"), answer: t("mc7.qa.satoshi.a") },
    { question: t("mc7.qa.bgp.q"), answer: t("mc7.qa.bgp.a") },
    { question: t("mc7.qa.ipv6.q"), answer: t("mc7.qa.ipv6.a") },
    { question: t("mc7.qa.lightning.q"), answer: t("mc7.qa.lightning.a") },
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
            <Globe className="h-4 w-4 text-cyan-500" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("mc7.date")} · {t("mc7.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Infraestructura de Internet:{" "}
            <span className="text-cyan-500">
              Redes, BGP y Bitcoin
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {t("mc7.subtitle")}
          </p>
          <div className="mt-1 text-xs text-muted-foreground/70">
            {t("mc7.speaker")} · {t("mc7.location")}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Internet</Badge>
            <Badge variant="outline" className="text-xs">BGP</Badge>
            <Badge variant="outline" className="text-xs">Infraestructura</Badge>
            <Badge variant="outline" className="text-xs">Redes</Badge>
            <Badge variant="outline" className="text-xs">Seguridad</Badge>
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

      {/* ==================== TAB 1: ORÍGENES ==================== */}
      {activeTab === "tab-1" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "intro",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.intro.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.intro.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground mb-1">Esquema</p>
                    <p className="text-xs text-muted-foreground">{t("mc7.intro.outline")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.intro.title")} completed={completed.includes("intro")} />
                </div>
              ),
            },
            {
              id: "why",
              content: (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-500 text-sm font-bold">
                      1
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight">
                      {t("mc7.why.title")}
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.why.desc")}
                  </p>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc7.why.examples")}</p>
                  </div>
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc7.why.decentralized")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.why.title")} completed={completed.includes("why")} />
                </div>
              ),
            },
            {
              id: "arpanet",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.arpanet.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.arpanet.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground mb-1">Hitos</p>
                    <p className="text-xs text-muted-foreground">{t("mc7.arpanet.milestones")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.arpanet.title")} completed={completed.includes("arpanet")} />
                </div>
              ),
            },
            {
              id: "circuit-packet",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    Circuitos vs. Paquetes
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc7.fc.circuit.front")}
                      back={t("mc7.fc.circuit.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc7.fc.packet.front")}
                      back={t("mc7.fc.packet.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc7.packet.nuclear")}</p>
                  </div>
                  <CheckpointNode label="Circuitos vs Paquetes" completed={completed.includes("circuit-packet")} />
                </div>
              ),
            },
            {
              id: "cables",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.cables.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.cables.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">Cable submarino</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.cables.capacity").split(". ")[0]}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">Satélite</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.cables.capacity").split(". ")[1]}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("mc7.cables.title")} completed={completed.includes("cables")} />
                </div>
              ),
            },
            {
              id: "starlink",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.starlink.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.starlink.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">Blockstream Satellite</p>
                    <p className="mt-1 text-xs text-muted-foreground">{t("mc7.starlink.blockstream")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.starlink.title")} completed={completed.includes("starlink")} />
                </div>
              ),
            },
            {
              id: "quiz-1",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Orígenes</h3>
                  <MiniQuiz
                    question={t("mc7.quiz1.q")}
                    options={[
                      { label: "Porque los paquetes son más baratos de transmitir", value: "a" },
                      { label: "Para sobrevivir a ataques: paquetes pueden reenrutarse alrededor de la destrucción", value: "b" },
                      { label: "Porque los circuitos no existían en los años 70", value: "c" },
                      { label: "Porque los satélites solo soportan paquetes", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc7.quiz1.a")}
                    onCorrect={handleQuiz1}
                  />
                  <CheckpointNode label="Quiz 1" completed={completed.includes("quiz-1")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 2: FUNDAMENTOS ==================== */}
      {activeTab === "tab-2" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "vocab",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.vocab.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.vocab.fai")}
                  </p>
                  <ConceptMap
                    nodes={[
                      { id: "peering", label: "Peering", x: 80, y: 60, description: t("mc7.vocab.peering") },
                      { id: "transit", label: "Tránsito", x: 280, y: 60, description: t("mc7.vocab.transit") },
                      { id: "tier1", label: "Tier 1", x: 80, y: 180, description: t("mc7.vocab.tier1") },
                      { id: "tier2", label: "Tier 2", x: 280, y: 180, description: t("mc7.vocab.tier2") },
                      { id: "ixp", label: "IXP", x: 180, y: 280, description: t("mc7.vocab.ixp") },
                    ]}
                    edges={[
                      { from: "peering", to: "tier1", label: "conexión" },
                      { from: "transit", to: "tier2", label: "vista completa" },
                      { from: "tier1", to: "ixp", label: "puntos" },
                      { from: "tier2", to: "ixp", label: "intercambio" },
                    ]}
                    height={340}
                  />
                  <CheckpointNode label={t("mc7.vocab.title")} completed={completed.includes("vocab")} />
                </div>
              ),
            },
            {
              id: "devices",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.devices.title")}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Hub</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.devices.hub")}</p>
                    </div>
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                      <p className="text-xs font-semibold">Switch</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.devices.switch")}</p>
                    </div>
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                      <p className="text-xs font-semibold">Router</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.devices.router")}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("mc7.devices.title")} completed={completed.includes("devices")} />
                </div>
              ),
            },
            {
              id: "routing",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.routing.title")}
                  </h2>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">{t("mc7.routing.direct")}</p>
                    <p className="text-xs text-muted-foreground">{t("mc7.routing.static")}</p>
                    <p className="text-xs text-muted-foreground">{t("mc7.routing.default")}</p>
                    <p className="text-xs font-semibold mt-3">{t("mc7.routing.dynamic")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.routing.title")} completed={completed.includes("routing")} />
                </div>
              ),
            },
            {
              id: "asn",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.asn.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.asn.desc")}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc7.fc.asn.front")}
                      back={t("mc7.fc.asn.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc7.fc.peering.front")}
                      back={t("mc7.fc.peering.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc7.asn.rir")}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{t("mc7.asn.ipv4")} {t("mc7.asn.ipv6")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.asn.title")} completed={completed.includes("asn")} />
                </div>
              ),
            },
            {
              id: "quiz-2",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: Fundamentos</h3>
                  <MiniQuiz
                    question={t("mc7.quiz2.q")}
                    options={[
                      { label: "Un protocolo de enrutamiento como OSPF", value: "a" },
                      { label: "El identificador de tu red en internet global; un ASN = un ISP", value: "b" },
                      { label: "La dirección IP de un router", value: "c" },
                      { label: "Un tipo de cable submarino", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc7.quiz2.a")}
                    onCorrect={handleQuiz2}
                  />
                  <CheckpointNode label="Quiz 2" completed={completed.includes("quiz-2")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 3: BGP ==================== */}
      {activeTab === "tab-3" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "bgp",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.bgp.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.bgp.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">RIB</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.bgp.rib")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">FIB</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.bgp.fib")}</p>
                    </div>
                  </div>
                  <FlashCard
                    front={t("mc7.fc.bgp.front")}
                    back={t("mc7.fc.bgp.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <CheckpointNode label={t("mc7.bgp.title")} completed={completed.includes("bgp")} />
                </div>
              ),
            },
            {
              id: "aspath",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.aspath.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.aspath.desc")}
                  </p>
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc7.aspath.rules")}</p>
                  </div>
                  <FlashCard
                    front={t("mc7.fc.aspath.front")}
                    back={t("mc7.fc.aspath.back")}
                    frontLabel={t("flashcard.concept")}
                    backLabel={t("flashcard.definition")}
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">Tráfico salida</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.traffic.egress")}</p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-xs font-semibold text-foreground">Tráfico entrada</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.traffic.ingress")}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("mc7.aspath.title")} completed={completed.includes("aspath")} />
                </div>
              ),
            },
            {
              id: "economics",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.economics.title")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FlashCard
                      front={t("mc7.fc.transit.front")}
                      back={t("mc7.fc.transit.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                    <FlashCard
                      front={t("mc7.fc.peering.front")}
                      back={t("mc7.fc.peering.back")}
                      frontLabel={t("flashcard.concept")}
                      backLabel={t("flashcard.definition")}
                    />
                  </div>
                  <CheckpointNode label={t("mc7.economics.title")} completed={completed.includes("economics")} />
                </div>
              ),
            },
            {
              id: "quiz-3",
              content: (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold tracking-tight">Checkpoint: BGP</h3>
                  <MiniQuiz
                    question={t("mc7.quiz3.q")}
                    options={[
                      { label: "RIB es hardware, FIB es software", value: "a" },
                      { label: "RIB tiene múltiples rutas; FIB tiene la mejor ruta para reenvío real", value: "b" },
                      { label: "Son lo mismo en routers diferentes", value: "c" },
                      { label: "RIB es para IPv4, FIB para IPv6", value: "d" },
                    ]}
                    correctValue="b"
                    explanation={t("mc7.quiz3.a")}
                    onCorrect={handleQuiz3}
                  />
                  <CheckpointNode label="Quiz 3" completed={completed.includes("quiz-3")} />
                </div>
              ),
            },
          ]}
        />
      )}

      {/* ==================== TAB 4: SEGURIDAD E IMPLEMENTACIÓN ==================== */}
      {activeTab === "tab-4" && (
        <ScrollyTeller
          onSectionVisible={handleSectionVisible}
          sections={[
            {
              id: "trust",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.trust.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.trust.desc")}
                  </p>
                  <CheckpointNode label={t("mc7.trust.title")} completed={completed.includes("trust")} />
                </div>
              ),
            },
            {
              id: "incidents",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.incidents.title")}
                  </h2>
                  <div className="space-y-3">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Telecom Malaysia</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.malaysia")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Pakistan Telecom / YouTube</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.pakistan")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Facebook 2021</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.facebook")}</p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
                      <p className="text-xs font-semibold">MyEtherWallet 2018</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.incidents.mew")}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("mc7.incidents.title")} completed={completed.includes("incidents")} />
                </div>
              ),
            },
            {
              id: "defenses",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.defenses.title")}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                      <p className="text-xs font-semibold">Max Prefix</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.maxprefix")}</p>
                    </div>
                    <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                      <p className="text-xs font-semibold">Route Objects</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.routeobjects")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Bogones</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.bogons")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">BCP 38</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.defenses.bcp38")}</p>
                    </div>
                  </div>
                  <CheckpointNode label={t("mc7.defenses.title")} completed={completed.includes("defenses")} />
                </div>
              ),
            },
            {
              id: "rpki",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.rpki.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.rpki.desc")}
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-2 text-center">
                      <p className="text-xs font-semibold text-green-600 dark:text-green-400">Valid</p>
                      <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[0]}</p>
                    </div>
                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-2 text-center">
                      <p className="text-xs font-semibold text-destructive">Invalid</p>
                      <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[1]}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-2 text-center">
                      <p className="text-xs font-semibold">Unknown</p>
                      <p className="text-[10px] text-muted-foreground">{t("mc7.rpki.states").split(". ")[2]}</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{t("mc7.rpki.deployment")}</p>
                  <CheckpointNode label={t("mc7.rpki.title")} completed={completed.includes("rpki")} />
                </div>
              ),
            },
            {
              id: "selfhost",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.selfhost.title")}
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Home Lab</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.selfhost.homelab")}</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">Data Center</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">{t("mc7.selfhost.datacenter")}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-4 py-3">
                    <p className="text-xs font-semibold">Pasos</p>
                    <p className="mt-1 text-xs text-muted-foreground">{t("mc7.selfhost.steps")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.selfhost.title")} completed={completed.includes("selfhost")} />
                </div>
              ),
            },
            {
              id: "anycast",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.anycast.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.anycast.desc")}
                  </p>
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold">{t("mc7.anycast.uses")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.anycast.title")} completed={completed.includes("anycast")} />
                </div>
              ),
            },
            {
              id: "manrs",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.manrs.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.manrs.desc")}
                  </p>
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                    <p className="text-xs italic text-muted-foreground">{t("mc7.conclusions.desc")}</p>
                  </div>
                  <CheckpointNode label={t("mc7.manrs.title")} completed={completed.includes("manrs")} />
                </div>
              ),
            },
            {
              id: "qa-session",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.qa.title")}
                  </h2>
                  <AccordionQA items={qaItems} />
                  <CheckpointNode label={t("mc7.qa.title")} completed={completed.includes("qa-session")} />
                </div>
              ),
            },
            {
              id: "resources",
              content: (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold tracking-tight">
                    {t("mc7.resources.title")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("mc7.resources.desc")}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">MANRS</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">Normas de seguridad de enrutamiento</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">RIRs</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">RIPE, ARIN, APNIC, LACNIC, AFRINIC</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">NOGs</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">Network Operator Groups locales</p>
                    </div>
                    <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                      <p className="text-xs font-semibold">RPKI</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">Route Origin Authorization</p>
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
