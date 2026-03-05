"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Code2, BookOpen, FileCode, Blocks, Share2, GitBranch, Layers } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";

const SLUG = "6-protocolo-bitcoin";

const ICONS = [BookOpen, FileCode, Layers, Blocks, GitBranch, Share2, Share2, BookOpen];

function getRecap6Sections(t: (key: string) => string): RecapSection[] {
  return [
    {
      id: "intro",
      slug: "intro",
      title: t("mc6.card.intro.title"),
      description: t("mc6.card.intro.desc"),
      tags: ["Fuente", "BIPs", "Revisión"],
      hasInteractive: true,
      progressLabel: "Intro",
      icon: BookOpen,
    },
    {
      id: "file-map",
      slug: "file-map",
      title: t("mc6.card.file-map.title"),
      description: t("mc6.card.file-map.desc"),
      tags: ["Codebase", "Bitcoin Core"],
      hasInteractive: true,
      progressLabel: "Mapa",
      icon: FileCode,
    },
    {
      id: "transactions",
      slug: "transactions",
      title: t("mc6.card.transactions.title"),
      description: t("mc6.card.transactions.desc"),
      tags: ["CTxIn", "CTxOut", "EvalScript"],
      hasInteractive: true,
      progressLabel: "Tx",
      icon: Layers,
    },
    {
      id: "merkle-tree",
      slug: "merkle-tree",
      title: t("mc6.card.merkle-tree.title"),
      description: t("mc6.card.merkle-tree.desc"),
      tags: ["Merkle", "SPV"],
      hasInteractive: true,
      progressLabel: "Merkle",
      icon: Blocks,
    },
    {
      id: "consensus",
      slug: "consensus",
      title: t("mc6.card.consensus.title"),
      description: t("mc6.card.consensus.desc"),
      tags: ["PoW", "Validación", "UTXO"],
      hasInteractive: false,
      progressLabel: "Consenso",
      icon: GitBranch,
    },
    {
      id: "network",
      slug: "network",
      title: t("mc6.card.network.title"),
      description: t("mc6.card.network.desc"),
      tags: ["P2P", "Mempool"],
      hasInteractive: false,
      progressLabel: "Red",
      icon: Share2,
    },
    {
      id: "contribuir",
      slug: "contribuir",
      title: t("mc6.card.contribuir.title"),
      description: t("mc6.card.contribuir.desc"),
      tags: ["Contribuir", "PRs"],
      hasInteractive: true,
      progressLabel: "Contribuir",
      icon: Share2,
    },
    {
      id: "resources",
      slug: "resources",
      title: t("mc6.card.resources.title"),
      description: t("mc6.card.resources.desc"),
      tags: ["Docs", "Links"],
      hasInteractive: false,
      progressLabel: "Recursos",
      icon: BookOpen,
    },
  ].map((s, i) => ({ ...s, icon: ICONS[i] }));
}

export default function ProtocoloBitcoinLandingPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.length) setCompleted(saved.completedSections);
  }, []);

  const handleReset = () => {
    resetProgress();
    setCompleted([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-12">
      <RecapLanding
        slug={SLUG}
        title={t("mc6.title")}
        subtitle={t("mc6.subtitle")}
        date={t("mc6.date")}
        lecture={t("mc6.lecture")}
        badges={["Bitcoin Core", "C++", "Protocolo", "Contribuir", "BIPs"]}
        summary={<p>{t("mc6.summary")}</p>}
        sections={getRecap6Sections(t)}
        completedSections={completed}
        headerIcon={Code2}
      />

      <Separator className="opacity-50" />
      <div className="flex items-center justify-between pb-8">
        <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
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
