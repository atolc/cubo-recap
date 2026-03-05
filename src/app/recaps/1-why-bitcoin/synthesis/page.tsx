"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Bitcoin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionNav from "@/components/recap-kit/SectionNav";
import BookShelf from "@/components/recap-kit/BookShelf";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import { markSectionComplete, markRecapComplete, getRecapProgress } from "@/lib/gamification";

const SLUG = "1-why-bitcoin";
const SECTION_ORDER = ["store-of-value", "medium-of-exchange", "unit-of-account", "system-of-control", "synthesis"];

const BOOKS = [
  { title: "The Bitcoin Standard", author: "Saifedean Ammous", color: "#92400e" },
  { title: "The Fiat Standard", author: "Saifedean Ammous", color: "#1e3a5f" },
  { title: "Principles of Economics", author: "Saifedean Ammous", color: "#4a1942" },
  { title: "Broken Money", author: "Lyn Alden", color: "#1a1a2e" },
  { title: "Cypherpunks", author: "Julian Assange", color: "#0d1b2a" },
  { title: "Check Your Financial Privilege", author: "Alex Gladstein", color: "#2d3436" },
  { title: "The Genesis Book", author: "Aaron van Wirdum", color: "#1b2631" },
  { title: "Why Bitcoin?", author: "Tomer Strolight", color: "#78350f" },
  { title: "The Ethics of Money Production", author: "J. G. Hulsmann", color: "#3c1642" },
];

function getNav(sectionSlug: string, t: (k: string) => string) {
  const idx = SECTION_ORDER.indexOf(sectionSlug);
  const prevSlug = SECTION_ORDER[idx - 1];
  const nextSlug = SECTION_ORDER[idx + 1];
  return {
    prevSection: prevSlug ? { title: t(`mc1.card.${prevSlug}.title`), href: `/recaps/${SLUG}/${prevSlug}` } : null,
    nextSection: null,
  };
}

export default function SynthesisPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState(false);
  const { prevSection } = getNav("synthesis", t);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved?.completedSections?.includes("synthesis")) setCompleted(true);
  }, []);

  const handleComplete = useCallback(() => {
    markSectionComplete(SLUG, "synthesis");
    markRecapComplete(SLUG);
    setCompleted(true);
  }, []);

  const eras = [
    { era: t("mc1.synth.era1"), desc: t("mc1.synth.era1_desc") },
    { era: t("mc1.synth.era2"), desc: t("mc1.synth.era2_desc") },
    { era: t("mc1.synth.era3"), desc: t("mc1.synth.era3_desc") },
    { era: t("mc1.synth.era4"), desc: t("mc1.synth.era4_desc") },
  ];

  return (
    <div className="space-y-12">
      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-10"
      >
        <div className="flex items-center gap-3">
          <Bitcoin className="h-6 w-6 text-amber-500" />
          <h1 className="text-2xl font-bold tracking-tight">{t("mc1.synthesis.title")}</h1>
        </div>

        <div className="space-y-3">
          {eras.map((item, i) => (
            <motion.div
              key={item.era}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3"
            >
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                {i + 1}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.era}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
          <p className="text-sm font-semibold text-amber-500">{t("mc1.synth.mission_title")}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("mc1.synth.mission")}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold tracking-tight mb-2">{t("mc1.resources.title")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground mb-4">{t("mc1.resources.desc")}</p>
          <BookShelf books={BOOKS} />
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-4">
            <p className="text-xs font-semibold text-foreground">{t("mc1.synth.online")}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              <li>• The Crypto Anarchist Manifesto — Timothy C. May</li>
              <li>• A Cypherpunk&apos;s Manifesto — Eric Hughes</li>
              <li>• Shelling Out — Nick Szabo</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 mt-3">
            <p className="text-xs font-semibold text-foreground">{t("mc1.synth.courses")}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              <li>• Bitcoin Journey (Bitcoin 101)</li>
              <li>• Hyperinflation Case Studies</li>
              <li>• Austrian School of Economics Fundamentals</li>
              <li>• History of Coinage</li>
            </ul>
          </div>
        </div>

        <CheckpointNode label={t("recap.completed")} completed={completed} active />

        {!completed && (
          <button
            onClick={handleComplete}
            className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            {t("recap.complete")}
          </button>
        )}
      </motion.div>

      <SectionNav recapTitle={t("mc1.title")} recapSlug={SLUG} prevSection={prevSection} nextSection={null} />
    </div>
  );
}
