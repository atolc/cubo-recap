"use client";

import { useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import {
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";
import { PiggyBank, Coins, Calculator, Shield, BookOpen } from "lucide-react";

const SLUG = "1-why-bitcoin";

function getRecap1Sections(t: (key: string) => string): RecapSection[] {
  return [
    {
      id: "store-of-value",
      slug: "store-of-value",
      title: t("mc1.card.store-of-value.title"),
      description: t("mc1.card.store-of-value.desc"),
      tags: ["Crusoe", "Ahorro", "Escasez", "Preferencia temporal"],
      hasInteractive: true,
      progressLabel: "Reserva",
    },
    {
      id: "medium-of-exchange",
      slug: "medium-of-exchange",
      title: t("mc1.card.medium-of-exchange.title"),
      description: t("mc1.card.medium-of-exchange.desc"),
      tags: ["Metales", "Señoreaje", "Ley de Gresham", "Degradación"],
      hasInteractive: true,
      progressLabel: "Intercambio",
    },
    {
      id: "unit-of-account",
      slug: "unit-of-account",
      title: t("mc1.card.unit-of-account.title"),
      description: t("mc1.card.unit-of-account.desc"),
      tags: ["Billetes", "Reserva fraccionaria", "Fiat", "Bretton Woods"],
      hasInteractive: false,
    },
    {
      id: "system-of-control",
      slug: "system-of-control",
      title: t("mc1.card.system-of-control.title"),
      description: t("mc1.card.system-of-control.desc"),
      tags: ["Censura", "Cypherpunks", "Privacidad", "KYC"],
      hasInteractive: true,
      progressLabel: "Control",
    },
    {
      id: "synthesis",
      slug: "synthesis",
      title: t("mc1.card.synthesis.title"),
      description: t("mc1.card.synthesis.desc"),
      tags: ["Virtualización", "Bitcoin", "Lectura", "Recursos"],
      hasInteractive: false,
      progressLabel: "Síntesis",
    },
  ];
}

export default function WhyBitcoinLandingPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.length) {
      setCompleted(saved.completedSections);
    }
  }, []);

  const handleReset = () => {
    resetProgress();
    setCompleted([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sectionsWithIcons: RecapSection[] = getRecap1Sections(t).map((s, i) => {
    const icons = [PiggyBank, Coins, Calculator, Shield, BookOpen];
    return { ...s, icon: icons[i] };
  });

  return (
    <div className="space-y-12">
      <RecapLanding
        slug={SLUG}
        title={t("mc1.title")}
        subtitle={t("mc1.subtitle")}
        date={t("mc1.date")}
        lecture={t("mc1.lecture")}
        badges={["Bitcoin", "Dinero", "Economía Austriaca", "Cypherpunks"]}
        summary={<p>{t("mc1.summary")}</p>}
        sections={sectionsWithIcons}
        completedSections={completed}
      />

      <Separator className="opacity-50" />
      <div className="flex items-center justify-between pb-8">
        <Link
          href="/"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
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
