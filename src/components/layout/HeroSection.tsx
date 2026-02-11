"use client";

import { motion } from "framer-motion";
import { Box, ArrowDown, Gamepad2, BarChart3, BookOpenCheck } from "lucide-react";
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
    <section className="relative flex min-h-[70vh] flex-col pt-4 items-center justify-center px-4 sm:px-6 text-center">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        {/* Icon */}
        <motion.div
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/50 bg-card/50"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          <Box className="h-8 w-8 text-primary" />
        </motion.div>

        {/* Headline */}
        <h1 className="mx-auto max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          {t("hero.headline")}{" "}
          <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
            {t("hero.headline.accent")}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t("hero.subtitle")}
        </p>

        {/* CTA */}
        <motion.a
          href="#timeline"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("hero.cta")}
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.a>
      </motion.div>

      {/* Feature cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-10 mx-auto mt-16 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {features.map((f, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/50 bg-card/50 p-4 text-left transition-colors hover:border-primary/20"
          >
            <f.icon className="mb-2 h-4 w-4 text-primary" />
            <p className="text-xs font-semibold text-foreground">{f.title}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              {f.desc}
            </p>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-4 w-4 text-muted-foreground/40" />
      </motion.div>
    </section>
  );
}
