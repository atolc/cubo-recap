"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Clock } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";
import { Clock as ClockIcon, Pickaxe, Scale, Zap, TrendingUp, BookOpen } from "lucide-react";

const SLUG = "4-where-bitcoin";

function getRecap4Sections(t: (key: string) => string): RecapSection[] {
  return [
    { id: "timechain", slug: "timechain", title: t("mc4.card.timechain.title"), description: t("mc4.card.timechain.desc"), tags: ["Timechain", "Merkle", "Blockchain"], hasInteractive: true, progressLabel: "Timechain", icon: ClockIcon },
    { id: "mining", slug: "mining", title: t("mc4.card.mining.title"), description: t("mc4.card.mining.desc"), tags: ["PoW", "Halving", "Difficulty"], hasInteractive: true, progressLabel: "Minería", icon: Pickaxe },
    { id: "scalability", slug: "scalability", title: t("mc4.card.scalability.title"), description: t("mc4.card.scalability.desc"), tags: ["Escalabilidad", "Bañera"], hasInteractive: true, progressLabel: "Escala", icon: Scale },
    { id: "lightning", slug: "lightning", title: t("mc4.card.lightning.title"), description: t("mc4.card.lightning.desc"), tags: ["Lightning", "HTLC", "Routing"], hasInteractive: true, progressLabel: "Lightning", icon: Zap },
    { id: "adoption", slug: "adoption", title: t("mc4.card.adoption.title"), description: t("mc4.card.adoption.desc"), tags: ["Volatilidad", "Gresham", "Power Law"], hasInteractive: true, progressLabel: "Adopción", icon: TrendingUp },
    { id: "resources", slug: "resources", title: t("mc4.card.resources.title"), description: t("mc4.card.resources.desc"), tags: ["Recursos"], hasInteractive: false, progressLabel: "Recursos", icon: BookOpen },
  ];
}

export default function WhereBitcoinLandingPage() {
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
        title={t("mc4.title")}
        subtitle={t("mc4.subtitle")}
        date={t("mc4.date")}
        lecture={t("mc4.lecture")}
        badges={["Blockchain", "Minería", "Lightning", "Escalabilidad"]}
        summary={<p>{t("mc4.summary")}</p>}
        sections={getRecap4Sections(t)}
        completedSections={completed}
        headerIcon={Clock}
      />
      <Separator className="opacity-50" />
      <div className="flex items-center justify-between pb-8">
        <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">← {t("recap.back")}</Link>
        <button onClick={handleReset} className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30">
          <RotateCcw className="h-3 w-3" />{t("recap.reset")}
        </button>
      </div>
    </div>
  );
}
