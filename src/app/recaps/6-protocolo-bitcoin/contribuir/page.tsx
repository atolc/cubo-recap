"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Share2, FileSearch, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

import ContributionFlow from "@/components/recap-kit/ContributionFlow";
import AccordionQA from "@/components/recap-kit/AccordionQA";

export default function ContribuirPage() {
  const { t } = useI18n();

  const qaItems = [
    { question: t("mc6.qa.maintainer"), answer: t("mc6.qa.maintainer.a") },
    { question: t("mc6.qa.communication"), answer: t("mc6.qa.communication.a") },
    { question: t("mc6.qa.work.same"), answer: t("mc6.qa.work.same.a") },
    { question: t("mc6.qa.gui.qml"), answer: t("mc6.qa.gui.qml.a") },
  ];

  return (
    <div className="space-y-12">
      <div>
        <Link
          href="/recaps/6-protocolo-bitcoin"
          className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          {t("recap.back")} — Protocolo Bitcoin
        </Link>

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
            &quot;Lo que deberías hacer es ayudar a otros, en lugar de intentar contribuir con código tú mismo. Empieza revisando las pull requests de otros.&quot;
          </p>
        </div>

        <Link
          href="/recaps/6-protocolo-bitcoin"
          className="inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs font-medium text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("mc6.resources.back")}
        </Link>
      </div>
    </div>
  );
}
