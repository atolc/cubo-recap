"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Zap } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";
import { Globe, Layers, Zap as ZapIcon, MapPin, HelpCircle } from "lucide-react";

const SLUG = "2-mempool-space";

function getRecap2Sections(t: (key: string) => string): RecapSection[] {
  return [
    {
      id: "intro",
      slug: "intro",
      title: t("mc2.card.intro.title"),
      description: t("mc2.card.intro.desc"),
      tags: ["Block Space", "Open Source", "Adopción"],
      hasInteractive: false,
      progressLabel: "Intro",
    },
    {
      id: "phases",
      slug: "phases",
      title: t("mc2.card.phases.title"),
      description: t("mc2.card.phases.desc"),
      tags: ["Fases", "Comisiones", "In-Band", "Out-of-Band"],
      hasInteractive: false,
      progressLabel: "Fases",
    },
    {
      id: "accelerator",
      slug: "accelerator",
      title: t("mc2.card.accelerator.title"),
      description: t("mc2.card.accelerator.desc"),
      tags: ["Acelerador", "Uber", "Pools"],
      hasInteractive: true,
      progressLabel: "Acelerador",
    },
    {
      id: "elsalvador",
      slug: "elsalvador",
      title: t("mc2.card.elsalvador.title"),
      description: t("mc2.card.elsalvador.desc"),
      tags: ["El Salvador", "bitcoin.gov", "Data Trust"],
      hasInteractive: false,
      progressLabel: "El Salvador",
    },
    {
      id: "resources",
      slug: "resources",
      title: t("mc2.card.resources.title"),
      description: t("mc2.card.resources.desc"),
      tags: ["Q&A", "Recursos", "Cierre"],
      hasInteractive: false,
      progressLabel: "Recursos",
    },
  ].map((s, i) => ({
    ...s,
    icon: [Globe, Layers, ZapIcon, MapPin, HelpCircle][i],
  }));
}

export default function MempoolSpaceLandingPage() {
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
        title={t("mc2.title")}
        subtitle={t("mc2.subtitle")}
        date={t("mc2.date")}
        lecture={t("mc2.lecture")}
        badges={["Mempool", "Block Space", "Mining", "El Salvador"]}
        summary={<p>{t("mc2.summary")}</p>}
        sections={getRecap2Sections(t)}
        completedSections={completed}
        headerIcon={Zap}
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
