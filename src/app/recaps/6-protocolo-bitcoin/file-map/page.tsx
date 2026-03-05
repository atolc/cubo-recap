"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileCode } from "lucide-react";
import { useI18n } from "@/lib/i18n";

import SectionNav from "@/components/recap-kit/SectionNav";
import BitcoinCoreFileMap, { type FileEntry } from "@/components/recap-kit/BitcoinCoreFileMap";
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
    description: "Código fuente principal de Bitcoin Core.",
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
        description: "Primitivas de datos (transacciones, bloques).",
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
      {
        path: "src/consensus",
        label: "consensus/",
        description: "Lógica de consenso.",
        children: [
          { path: "src/consensus/merkle", label: "merkle.cpp", description: "ComputeMerkleRoot." },
        ],
      },
      { path: "src/validation", label: "validation.cpp", description: "AcceptToMemoryPool, CheckBlock, ConnectBlock.", isImportant: true },
      { path: "src/coins", label: "coins.cpp", description: "Caché UTXO, Chainstate." },
      { path: "src/pow", label: "pow.cpp", description: "GetNextWorkRequired, CheckProofOfWork." },
      { path: "src/net", label: "net.cpp", description: "Capa baja P2P: sockets, CNode." },
      { path: "src/net_processing", label: "net_processing.cpp", description: "ProcessMessage, mensajes P2P." },
      { path: "src/txmempool", label: "txmempool.cpp", description: "Almacenamiento y orden por fee density." },
      {
        path: "src/node",
        label: "node/",
        description: "Lógica del nodo.",
        children: [
          { path: "src/node/miner", label: "miner.cpp", description: "CreateNewBlock para mineros." },
        ],
      },
    ],
  },
];

export default function FileMapPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection, nextSection } = getNav("file-map", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("file-map")) setCompleted(true);
  }, []);

  const handleComplete = () => {
    markSectionComplete(SLUG, "file-map");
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
            <FileCode className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-medium text-muted-foreground">
              Subpágina · {t("mc6.lecture")}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Mapa de Archivos:{" "}
            <span className="text-orange-500">
              Bitcoin Core
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Estructura simplificada del código fuente. Haz clic en archivos o carpetas para ver descripciones. Los marcados en naranja son especialmente importantes.
          </p>
        </motion.div>
      </div>

      <div className="space-y-8">
        <BitcoinCoreFileMap entries={FILE_ENTRIES} />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Top 5 archivos para empezar
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>1. <strong className="text-foreground">doc/productivity.md</strong> — Cómo contribuir</li>
            <li>2. <strong className="text-foreground">doc/developer-notes.md</strong> — Notas técnicas</li>
            <li>3. <strong className="text-foreground">src/init.cpp</strong> — Inicialización del nodo</li>
            <li>4. <strong className="text-foreground">src/primitives/transaction.h</strong> — Estructura de transacciones</li>
            <li>5. <strong className="text-foreground">src/validation.cpp</strong> — Validación y mempool</li>
          </ul>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <FlashCard
            front={t("mc6.fc.init.front")}
            back={t("mc6.fc.init.back")}
            frontLabel={t("flashcard.concept")}
            backLabel={t("flashcard.definition")}
          />
          <FlashCard
            front="¿Dónde está el bucle principal?"
            back="src/bitcoin.cpp. Se toca muy raramente. init.cpp es el que abrirás a menudo para trabajar en el protocolo."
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
