"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Blocks, Hash } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

import MerkleTreeDemo from "@/components/recap-kit/MerkleTreeDemo";
import FlashCard from "@/components/recap-kit/FlashCard";

export default function MerkleTreePage() {
  const { t } = useI18n();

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
      </div>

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
