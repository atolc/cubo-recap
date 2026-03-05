"use client";

import { useState, useEffect } from "react";
import { RotateCcw, KeyRound } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";
import { Eye, Key, Banknote, Layers, BookOpen } from "lucide-react";

const SLUG = "3-how-bitcoin";

function getRecap3Sections(t: (key: string) => string): RecapSection[] {
  return [
    {
      id: "virtualization",
      slug: "virtualization",
      title: t("mc3.card.virtualization.title"),
      description: t("mc3.card.virtualization.desc"),
      tags: ["Virtualización", "Privacidad", "Desvirtualización"],
      hasInteractive: false,
      progressLabel: "Virtualización",
      icon: Eye,
    },
    {
      id: "cryptography",
      slug: "cryptography",
      title: t("mc3.card.cryptography.title"),
      description: t("mc3.card.cryptography.desc"),
      tags: ["Cifrado", "Claves", "Firmas"],
      hasInteractive: true,
      progressLabel: "Criptografía",
      icon: Key,
    },
    {
      id: "ecash",
      slug: "ecash",
      title: t("mc3.card.ecash.title"),
      description: t("mc3.card.ecash.desc"),
      tags: ["eCash", "Chaum", "Doble gasto"],
      hasInteractive: true,
      progressLabel: "eCash",
      icon: Banknote,
    },
    {
      id: "utxo",
      slug: "utxo",
      title: t("mc3.card.utxo.title"),
      description: t("mc3.card.utxo.desc"),
      tags: ["UTXO", "Billetes", "Bitcoin"],
      hasInteractive: false,
      progressLabel: "UTXO",
      icon: Layers,
    },
    {
      id: "resources",
      slug: "resources",
      title: t("mc3.card.resources.title"),
      description: t("mc3.card.resources.desc"),
      tags: ["Recursos", "Cypherpunks"],
      hasInteractive: false,
      progressLabel: "Recursos",
      icon: BookOpen,
    },
  ];
}

export default function HowBitcoinLandingPage() {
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
        title={t("mc3.title")}
        subtitle={t("mc3.subtitle")}
        date={t("mc3.date")}
        lecture={t("mc3.lecture")}
        badges={["Criptografía", "eCash", "UTXO", "Cypherpunks"]}
        summary={<p>{t("mc3.summary")}</p>}
        sections={getRecap3Sections(t)}
        completedSections={completed}
        headerIcon={KeyRound}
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
