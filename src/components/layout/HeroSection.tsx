"use client";

import { Box, ArrowDown, Gamepad2, BarChart3, BookOpenCheck } from "lucide-react";
import { Button, PrincipleCard, Reveal, Stagger } from "ues-ui";
import { useI18n } from "@/lib/i18n";

export default function HeroSection() {
  const { t } = useI18n();

  const features = [
    {
      icon: Gamepad2,
      title: t("landing.features.interactive"),
      desc: t("landing.features.interactive.desc"),
    },
    {
      icon: BarChart3,
      title: t("landing.features.progress"),
      desc: t("landing.features.progress.desc"),
    },
    {
      icon: BookOpenCheck,
      title: t("landing.features.open"),
      desc: t("landing.features.open.desc"),
    },
  ];

  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 pt-4 text-center sm:px-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <Reveal variant="up" className="relative z-10">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card shadow-ues-sm">
          <Box className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mx-auto max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          {t("hero.headline")}{" "}
          <span className="text-primary">{t("hero.headline.accent")}</span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t("hero.subtitle")}
        </p>

        <Button asChild className="mt-8">
          <a href="#timeline">
            {t("hero.cta")}
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </Button>
      </Reveal>

      <Stagger
        variant="up"
        step={0.08}
        delay={0.2}
        className="relative z-10 mx-auto mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {features.map((f, i) => (
          <PrincipleCard
            key={f.title}
            num={String(i + 1).padStart(2, "0")}
            title={f.title}
            icon={<f.icon className="h-4 w-4 text-primary" />}
            className="text-left"
          >
            <span className="block text-[11px] leading-relaxed text-muted-foreground">
              {f.desc}
            </span>
          </PrincipleCard>
        ))}
      </Stagger>

      <Reveal variant="fade" delay={0.6} className="absolute bottom-8">
        <ArrowDown className="h-4 w-4 text-muted-foreground/40" />
      </Reveal>
    </section>
  );
}