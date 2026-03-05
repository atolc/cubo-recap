"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Share2, FileSearch, MessageSquare } from "lucide-react";
import { useI18n } from "@/lib/i18n";

import SectionNav from "@/components/recap-kit/SectionNav";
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

export default function ContribuirPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("contribuir", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("contribuir")) setCompleted(true);
  }, []);

  const qaItems = [
    { question: t("mc6.qa.maintainer"), answer: t("mc6.qa.maintainer.a") },
    { question: t("mc6.qa.communication"), answer: t("mc6.qa.communication.a") },
    { question: t("mc6.qa.work.same"), answer: t("mc6.qa.work.same.a") },
    { question: t("mc6.qa.gui.qml"), answer: t("mc6.qa.gui.qml.a") },
  ];

  const handleComplete = () => {
    markSectionComplete(SLUG, "contribuir");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Share2 className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-medium text-muted-foreground">
              Subpágina · {t("mc6.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Guía para Contribuir:{" "}
            <span className="text-orange-500">
              Bitcoin Core
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Revisar primero, codificar después. El camino recomendado para nuevos desarrolladores del protocolo Bitcoin.
          </p>
        </motion.div>
      </div>

      <div className="space-y-8">
        <ContributionFlow
          onComplete={handleComplete}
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
        />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <FileSearch className="h-4 w-4 text-orange-500" />
            Recursos de entrada
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• doc/productivity.md — Guía de productividad</li>
            <li>• doc/developer-notes.md — Notas técnicas</li>
            <li>• BIP 3 — Proceso de contribución</li>
            <li>• IRC #bitcoin-core-dev — Canal de desarrollo</li>
            <li>• Bitcoin Stack Exchange — Preguntas antes de IRC</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-orange-500" />
            Preguntas frecuentes
          </h2>
          <AccordionQA items={qaItems} />
        </section>

        <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
          <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mb-1">
            Cita de Jon
          </p>
          <p className="text-sm italic text-muted-foreground">
            &quot;Lo que deberias hacer es ayudar a otros, en lugar de intentar contribuir con codigo tu mismo. Empieza revisando las pull requests de otros.&quot;
          </p>
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />
        {!completed && (
          <button onClick={handleComplete} className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90">
            {t("recap.complete")}
          </button>
        )}
      </div>
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />
    </div>
  );
}
