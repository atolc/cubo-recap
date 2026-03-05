"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Blocks, Hash } from "lucide-react";
import { useI18n } from "@/lib/i18n";

import SectionNav from "@/components/recap-kit/SectionNav";
import MerkleTreeDemo from "@/components/recap-kit/MerkleTreeDemo";
import FlashCard from "@/components/recap-kit/FlashCard";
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

export default function MerkleTreePage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("merkle-tree", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("merkle-tree")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "merkle-tree");
    setCompleted(true);
  };

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc6.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={nextSection} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Hash className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-medium text-muted-foreground">
              Subpágina · {t("mc6.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Árbol de Merkle:{" "}
            <span className="text-orange-500">
              Resumen Criptográfico de un Bloque
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Miles de transacciones condensadas en 32 bytes. Cómo Bitcoin permite probar que una transacción existe en un bloque sin descargar todo el bloque.
          </p>
        </motion.div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            ¿Qué es un Árbol de Merkle?
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("mc6.merkle.desc")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("mc6.merkle.how")}
          </p>
        </section>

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

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <Blocks className="h-4 w-4 text-orange-500" />
            En Bitcoin Core
          </h2>
          <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 px-4 py-3 font-mono text-xs">
            src/consensus/merkle.cpp — ComputeMerkleRoot
          </div>
          <p className="text-xs text-muted-foreground">
            La cabecera de cada bloque (80 bytes) incluye la raíz de Merkle. Con ~2,000–4,000 transacciones por bloque, 
            la raíz representa el compromiso criptográfico de todas ellas. Una SPV (Simplified Payment Verification) 
            puede verificar que una tx está en el bloque con solo O(log n) datos.
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard
            front={t("mc6.fc.merkle.front")}
            back={t("mc6.fc.merkle.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
          <FlashCard
            front="¿Por qué doble SHA256?"
            back="Bitcoin usa SHA256 dos veces (hash de hash) por cada hoja. Esto mitiga ataques de longitud, y es el estándar en muchos sistemas criptográficos (incluyendo direcciones)."
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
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
