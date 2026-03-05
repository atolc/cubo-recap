"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Clock, Brain, Landmark, Scale, Handshake, BookOpen, DollarSign } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";

const SLUG = "5-temporal-preference";

const ICONS = [Brain, Clock, Scale, Landmark, DollarSign, Handshake, BookOpen];

function getRecap5Sections(t: (key: string) => string): RecapSection[] {
  return [
    {
      id: "praxeology",
      slug: "praxeology",
      title: t("mc5.card.praxeology.title"),
      description: t("mc5.card.praxeology.desc"),
      tags: ["Praxeología", "Axiomas", "Acción Humana"],
      hasInteractive: true,
      progressLabel: "Praxeología",
      icon: Brain,
    },
    {
      id: "time-preference",
      slug: "time-preference",
      title: t("mc5.card.time-preference.title"),
      description: t("mc5.card.time-preference.desc"),
      tags: ["Preferencia Temporal", "Tiempo", "Interés"],
      hasInteractive: true,
      progressLabel: "Preferencia",
      icon: Clock,
    },
    {
      id: "crusoe-capital",
      slug: "crusoe-capital",
      title: t("mc5.card.crusoe-capital.title"),
      description: t("mc5.card.crusoe-capital.desc"),
      tags: ["Crusoe", "Capital", "Ahorro"],
      hasInteractive: false,
      progressLabel: "Capital",
      icon: Scale,
    },
    {
      id: "money",
      slug: "money",
      title: t("mc5.card.money.title"),
      description: t("mc5.card.money.desc"),
      tags: ["Dinero", "Trueque", "Señales de Precio"],
      hasInteractive: true,
      progressLabel: "Dinero",
      icon: Landmark,
    },
    {
      id: "taxes",
      slug: "taxes",
      title: t("mc5.card.taxes.title"),
      description: t("mc5.card.taxes.desc"),
      tags: ["Impuestos", "Capital", "Simulador"],
      hasInteractive: true,
      progressLabel: "Impuestos",
      icon: DollarSign,
    },
    {
      id: "civilization",
      slug: "civilization",
      title: t("mc5.card.civilization.title"),
      description: t("mc5.card.civilization.desc"),
      tags: ["Civilización", "Coerción", "Bitcoin"],
      hasInteractive: true,
      progressLabel: "Civilización",
      icon: Handshake,
    },
    {
      id: "resources",
      slug: "resources",
      title: t("mc5.card.resources.title"),
      description: t("mc5.card.resources.desc"),
      tags: ["Recursos", "Lecturas"],
      hasInteractive: false,
      progressLabel: "Recursos",
      icon: BookOpen,
    },
  ].map((s, i) => ({ ...s, icon: ICONS[i] }));
}

export default function TemporalPreferenceLandingPage() {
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
        title={t("mc5.title")}
        subtitle={t("mc5.subtitle")}
        date={t("mc5.date")}
        lecture={t("mc5.lecture")}
        badges={["Praxeología", "Preferencia Temporal", "Economía Austriaca", "Capital", "Civilización"]}
        summary={<p>{t("mc5.summary")}</p>}
        sections={getRecap5Sections(t)}
        completedSections={completed}
        headerIcon={Clock}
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
