"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "7-internet-infrastructure";
const SECTION_ORDER = ["origins", "fundamentals", "bgp", "security", "implementation", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc7.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc7.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function FundamentalsPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("fundamentals", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("fundamentals")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "fundamentals");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc7.card.fundamentals.title")}</h1>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.vocab.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.vocab.fai")}</p>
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
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.devices.title")}</h2>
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
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.routing.title")}</h2>
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">{t("mc7.routing.direct")}</p>
            <p className="text-xs text-muted-foreground">{t("mc7.routing.static")}</p>
            <p className="text-xs text-muted-foreground">{t("mc7.routing.default")}</p>
            <p className="text-xs font-semibold mt-3">{t("mc7.routing.dynamic")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc7.asn.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc7.asn.desc")}</p>
          <div className="grid gap-4 mt-4 sm:grid-cols-2">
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
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-4">
            <p className="text-xs font-semibold">{t("mc7.asn.rir")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("mc7.asn.ipv4")} {t("mc7.asn.ipv6")}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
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
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc7.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
