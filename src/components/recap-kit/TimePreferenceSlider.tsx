"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Flame, Heart, TreePine, Zap } from "lucide-react";
import { Card, CardContent, Slider } from "ues-ui";
import { cn } from "@/lib/utils";

interface TimePreferenceSliderProps {
  labels: {
    title: string;
    high: string;
    low: string;
    highDesc: string;
    lowDesc: string;
    level: string;
    fear: string;
    love: string;
    horizon: string;
    horizonShort: string;
    horizonLong: string;
    savings: string;
    savingsLow: string;
    savingsHigh: string;
    production: string;
    productionSimple: string;
    productionComplex: string;
  };
  className?: string;
}

export default function TimePreferenceSlider({
  labels,
  className,
}: TimePreferenceSliderProps) {
  const [preference, setPreference] = useState(50);

  const isHigh = preference > 65;
  const isLow = preference < 35;

  const horizonSteps = [
    { min: 76, label: "1d" },
    { min: 56, label: "1w" },
    { min: 41, label: "1y" },
    { min: 26, label: "10y" },
    { min: 0, label: "50y+" },
  ];
  const horizon = horizonSteps.find((s) => preference >= s.min)?.label ?? "—";

  const savingsSteps = [
    { min: 76, label: "0%" },
    { min: 56, label: "5%" },
    { min: 41, label: "15%" },
    { min: 26, label: "30%" },
    { min: 0, label: "50%+" },
  ];
  const savingsRate = savingsSteps.find((s) => preference >= s.min)?.label ?? "—";

  const productionStages =
    preference > 65
      ? 1
      : preference > 45
        ? 3
        : preference > 25
          ? 6
          : 10;

  return (
    <Card className={cn("space-y-5", className)}>
      <CardContent className="space-y-5 pt-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {labels.title}
      </p>

      {/* Slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1">
            <Heart className="h-3 w-3 text-green-500" />
            <span className="text-[10px] font-semibold text-green-500">
              {labels.low}
            </span>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.level}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-semibold text-destructive">
              {labels.high}
            </span>
            <Flame className="h-3 w-3 text-destructive" />
          </div>
        </div>
        <Slider
          min={5}
          max={95}
          step={1}
          value={[preference]}
          onValueChange={(v) => setPreference(v[0] ?? 50)}
          className="w-full"
        />
      </div>

      {/* Emotion spectrum */}
      <div className="relative h-8 rounded-lg overflow-hidden border border-border/30">
        <div className="absolute inset-0 bg-linear-to-r from-green-500/20 via-amber-500/20 to-destructive/20" />
        <motion.div
          animate={{ left: `${preference}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs",
              isHigh
                ? "border-destructive bg-destructive/10"
                : isLow
                  ? "border-green-500 bg-green-500/10"
                  : "border-amber-500 bg-amber-500/10"
            )}
          >
            {isHigh ? "😰" : isLow ? "🧘" : "⚖️"}
          </div>
        </motion.div>
        <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] text-green-500/60 font-semibold">
          {labels.love}
        </div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-destructive/60 font-semibold">
          {labels.fear}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 text-center">
          <Clock className="h-3.5 w-3.5 mx-auto text-muted-foreground mb-1" />
          <p className="text-[9px] text-muted-foreground/60 uppercase">
            {labels.horizon}
          </p>
          <p className="font-mono text-xs font-semibold text-foreground">
            {horizon}
          </p>
        </div>
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 text-center">
          <TreePine className="h-3.5 w-3.5 mx-auto text-muted-foreground mb-1" />
          <p className="text-[9px] text-muted-foreground/60 uppercase">
            {labels.savings}
          </p>
          <p className="font-mono text-xs font-semibold text-foreground">
            {savingsRate}
          </p>
        </div>
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 text-center">
          <Zap className="h-3.5 w-3.5 mx-auto text-muted-foreground mb-1" />
          <p className="text-[9px] text-muted-foreground/60 uppercase">
            {labels.production}
          </p>
          <p className="font-mono text-xs font-semibold text-foreground">
            {productionStages} {productionStages === 1 ? "stage" : "stages"}
          </p>
        </div>
      </div>

      {/* Production stages visualization */}
      <div className="flex gap-1 items-end" style={{ height: 48 }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const active = i < productionStages;
          const h = active ? 8 + i * 4 : 3;
          return (
            <motion.div
              key={i}
              animate={{
                height: h,
                opacity: active ? 1 : 0.2,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.03 }}
              className={cn(
                "flex-1 rounded-sm",
                active
                  ? isHigh
                    ? "bg-destructive/40"
                    : isLow
                      ? "bg-green-500/40"
                      : "bg-amber-500/40"
                  : "bg-secondary/40"
              )}
            />
          );
        })}
      </div>

      {/* Info card */}
      {isHigh && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3"
        >
          <p className="text-xs font-semibold text-destructive">{labels.high}</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
            {labels.highDesc}
          </p>
        </motion.div>
      )}
      {isLow && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3"
        >
          <p className="text-xs font-semibold text-green-500">{labels.low}</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
            {labels.lowDesc}
          </p>
        </motion.div>
      )}
      {!isHigh && !isLow && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3"
        >
          <p className="text-[11px] leading-relaxed text-muted-foreground italic">
            {labels.horizonShort} → {labels.horizonLong}
          </p>
        </motion.div>
      )}
      </CardContent>
    </Card>
  );
}
