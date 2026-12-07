"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Share2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import ContributionFlow from "@/components/recap-kit/ContributionFlow";
import AccordionQA from "@/components/recap-kit/AccordionQA";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "6-protocolo-bitcoin";
const SECTION_ORDER = ["intro", "file-map", "transactions", "merkle-tree", "consensus", "network", "contribuir", "resources"];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t("mc6.card." + prevSlug + ".title"), href: "/recaps/" + SLUG + "/" + prevSlug } : null,
    nextSection: nextSlug ? { title: t("mc6.card." + nextSlug + ".title"), href: "/recaps/" + SLUG + "/" + nextSlug } : null,
  };
}

export default function NetworkPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("network", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("network")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "network");
    setCompleted(true);
  };

  const qaItems = [
    { question: t("mc6.qa.maintainer"), answer: t("mc6.qa.maintainer.a") },
    { question: t("mc6.qa.communication"), answer: t("mc6.qa.communication.a") },
  ];

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-10">
        <h1 className="text-2xl font-bold tracking-tight">{t("mc6.p2p.title")}</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.p2p.desc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.p2p.process")}</p>
        <ConceptMap
          nodes={[
            { id: "net", label: "net.cpp", x: 100, y: 80, description: "Capa baja: sockets, CNode" },
            { id: "proc", label: "net_processing.cpp", x: 350, y: 80, description: "ProcessMessage, mensajes" },
            { id: "msgs", label: "version, verack, getdata...", x: 225, y: 180, description: "Tipos de mensaje" },
          ]}
          edges={[
            { from: "net", to: "proc", label: "conexion" },
            { from: "proc", to: "msgs", label: "procesa" },
          ]}
          height={240}
        />

        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.mempool.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.mempool.desc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.mempool.block")}</p>

        <h2 className="text-xl font-semibold tracking-tight">{t("mc6.contribution.title")}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{t("mc6.contribution.desc")}</p>
        <p className="text-xs text-orange-600 dark:text-orange-400">{t("mc6.contribution.irc")}</p>
        <p className="text-xs text-muted-foreground">{t("mc6.contribution.ai")}</p>
        <p className="text-xs italic text-muted-foreground">{t("mc6.contribution.humble")}</p>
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
          onComplete={handleComplete}
        />
        <AccordionQA items={qaItems} />
        <CheckpointNode label={t("recap.completed")} completed={completed} active />
      </motion.div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
