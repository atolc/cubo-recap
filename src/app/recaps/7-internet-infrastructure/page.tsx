"use client";

import { useState, useEffect } from "react";
import { RotateCcw, Globe, Network, Route, Shield, BookOpen } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { Separator } from "@/components/ui/separator";
import RecapLanding, { type RecapSection } from "@/components/recap-kit/RecapLanding";
import { getRecapProgress, resetProgress } from "@/lib/gamification";

const SLUG = "7-internet-infrastructure";

const ICONS = [Globe, Network, Route, Shield, BookOpen, BookOpen];

function getRecap7Sections(t: (key: string) => string): RecapSection[] {
  return [
    { id: "origins", slug: "origins", title: t("mc7.card.origins.title"), description: t("mc7.card.origins.desc"), tags: ["ARPANET", "TCP/IP", "Paquetes"], hasInteractive: true, progressLabel: "Orígenes", icon: Globe },
    { id: "fundamentals", slug: "fundamentals", title: t("mc7.card.fundamentals.title"), description: t("mc7.card.fundamentals.desc"), tags: ["FAI", "ASN", "Router"], hasInteractive: true, progressLabel: "Fundamentos", icon: Network },
    { id: "bgp", slug: "bgp", title: t("mc7.card.bgp.title"), description: t("mc7.card.bgp.desc"), tags: ["BGP", "AS Path"], hasInteractive: true, progressLabel: "BGP", icon: Route },
    { id: "security", slug: "security", title: t("mc7.card.security.title"), description: t("mc7.card.security.desc"), tags: ["RPKI", "MANRS"], hasInteractive: true, progressLabel: "Seguridad", icon: Shield },
    { id: "implementation", slug: "implementation", title: t("mc7.card.implementation.title"), description: t("mc7.card.implementation.desc"), tags: ["ASN", "RIRs", "Anycast"], hasInteractive: true, progressLabel: "Implementación", icon: BookOpen },
    { id: "resources", slug: "resources", title: t("mc7.card.resources.title"), description: t("mc7.card.resources.desc"), tags: ["Recursos"], hasInteractive: false, progressLabel: "Recursos", icon: BookOpen },
  ].map((s, i) => ({ ...s, icon: ICONS[i] }));
}

export default function InternetInfrastructureLandingPage() {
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
        title={t("mc7.title")}
        subtitle={t("mc7.subtitle")}
        date={t("mc7.date")}
        lecture={t("mc7.lecture")}
        badges={["Internet", "BGP", "Redes", "RPKI", "Infraestructura"]}
        summary={<p>{t("mc7.summary")}</p>}
        sections={getRecap7Sections(t)}
        completedSections={completed}
        headerIcon={Globe}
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
