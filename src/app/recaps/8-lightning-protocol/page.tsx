"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Zap, Network, Route, Layers, BookOpen } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";

const SLUG = "8-lightning-protocol";

const ICONS = [Zap, Network, Route, Layers, Layers, BookOpen];

function getRecap8Sections(t: (key: string) => string): RecapSection[] {
  return [
    { id: "scalability", slug: "scalability", title: t("mc8.card.scalability.title"), description: t("mc8.card.scalability.desc"), tags: ["Lightning", "L2"], hasInteractive: true, progressLabel: "Escalabilidad", icon: Zap },
    { id: "channels", slug: "channels", title: t("mc8.card.channels.title"), description: t("mc8.card.channels.desc"), tags: ["Canales", "2-de-2"], hasInteractive: true, progressLabel: "Canales", icon: Network },
    { id: "routing", slug: "routing", title: t("mc8.card.routing.title"), description: t("mc8.card.routing.desc"), tags: ["HTLC", "Routing"], hasInteractive: true, progressLabel: "Routing", icon: Route },
    { id: "liquidity", slug: "liquidity", title: t("mc8.card.liquidity.title"), description: t("mc8.card.liquidity.desc"), tags: ["Liquidez", "Onion"], hasInteractive: true, progressLabel: "Liquidez", icon: Layers },
    { id: "advanced", slug: "advanced", title: t("mc8.card.advanced.title"), description: t("mc8.card.advanced.desc"), tags: ["ARC", "Taproot", "L402"], hasInteractive: true, progressLabel: "Avanzado", icon: Layers },
    { id: "resources", slug: "resources", title: t("mc8.card.resources.title"), description: t("mc8.card.resources.desc"), tags: ["Recursos"], hasInteractive: false, progressLabel: "Recursos", icon: BookOpen },
  ].map((s, i) => ({ ...s, icon: ICONS[i] }));
}

export default function LightningProtocolLandingPage() {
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
        title={t("mc8.title")}
        subtitle={t("mc8.subtitle")}
        date={t("mc8.date")}
        lecture={t("mc8.lecture")}
        badges={["Lightning", "HTLC", "Canales", "Liquidez", "L402"]}
        summary={<p>{t("mc8.summary")}</p>}
        sections={getRecap8Sections(t)}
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
