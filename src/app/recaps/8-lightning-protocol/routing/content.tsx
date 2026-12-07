"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Route } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import FlashCard from "@/components/recap-kit/FlashCard";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "8-lightning-protocol";
const SECTION_ORDER = ["scalability", "channels", "routing", "liquidity", "advanced", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc8.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc8.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function RoutingPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("routing", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("routing")) setCompleted(true);
  }, []);

  const handleQuizCorrect = () => {
    markSectionComplete(SLUG, "routing");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc8.card.routing.title")}</h1>

        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
              <Route className="h-4 w-4" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight">{t("mc8.routing.title")}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.routing.desc")}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.htlc.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.htlc.desc")}</p>
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 mt-3">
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
        </div>

        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-3">{t("mc8.onion.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t("mc8.onion.desc")}</p>
          <FlashCard
            front={t("mc8.fc.onion.front")}
            back={t("mc8.fc.onion.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
        </div>

        <h3 className="text-lg font-semibold tracking-tight">Checkpoint</h3>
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
          onCorrect={handleQuizCorrect}
        />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc8.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
