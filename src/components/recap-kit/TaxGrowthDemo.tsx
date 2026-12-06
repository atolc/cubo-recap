"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TreePine, Scissors, TrendingUp, RotateCcw } from "lucide-react";
import { Slider } from "ues-ui";
import { cn } from "@/lib/utils";

interface TaxGrowthDemoProps {
  labels: {
    title: string;
    taxRate: string;
    year: string;
    trees: string;
    apples: string;
    freeMarket: string;
    withTax: string;
    lostGrowth: string;
    explanation: string;
    reset: string;
    noTax: string;
    lowTax: string;
    highTax: string;
    confiscatory: string;
  };
  className?: string;
}

function simulate(taxRate: number, years: number) {
  const free: number[] = [1];
  const taxed: number[] = [1];
  let taxedAccum = 0;

  for (let y = 1; y <= years; y++) {
    free.push(free[y - 1] * 2);

    const profit = taxed[y - 1];
    const afterTax = profit * (1 - taxRate / 100);
    taxedAccum += afterTax;
    const wholeTrees = Math.floor(taxedAccum);
    taxedAccum -= wholeTrees;
    taxed.push(taxed[y - 1] + wholeTrees);
  }

  return { free, taxed };
}

export default function TaxGrowthDemo({
  labels,
  className,
}: TaxGrowthDemoProps) {
  const [taxRate, setTaxRate] = useState(50);
  const years = 8;

  const { free, taxed } = useMemo(() => simulate(taxRate, years), [taxRate]);

  const maxTrees = free[years];
  const lostPct =
    maxTrees > 0
      ? Math.round(((maxTrees - taxed[years]) / maxTrees) * 100)
      : 0;

  const regime =
    taxRate < 10
      ? "free"
      : taxRate < 40
        ? "low"
        : taxRate < 70
          ? "high"
          : "confiscatory";

  const regimeLabel =
    regime === "free"
      ? labels.noTax
      : regime === "low"
        ? labels.lowTax
        : regime === "high"
          ? labels.highTax
          : labels.confiscatory;

  const regimeColor =
    regime === "free"
      ? "text-green-500"
      : regime === "low"
        ? "text-amber-500"
        : regime === "high"
          ? "text-destructive/80"
          : "text-destructive";

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/30 p-5 space-y-5",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {labels.title}
      </p>

      {/* Tax slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-semibold text-green-500">0%</span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.taxRate}: <span className={regimeColor}>{taxRate}% — {regimeLabel}</span>
          </span>
          <span className="text-[10px] font-semibold text-destructive">100%</span>
        </div>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[taxRate]}
          onValueChange={(v) => setTaxRate(v[0] ?? 0)}
          className="w-full"
        />
      </div>

      {/* Bar chart comparison */}
      <div className="space-y-1">
        {Array.from({ length: years + 1 }).map((_, y) => {
          const freeW = maxTrees > 0 ? (free[y] / maxTrees) * 100 : 0;
          const taxW = maxTrees > 0 ? (taxed[y] / maxTrees) * 100 : 0;
          return (
            <div key={y} className="flex items-center gap-2">
              <span className="w-6 text-right font-mono text-[9px] text-muted-foreground/50">
                Y{y}
              </span>
              <div className="flex-1 space-y-0.5">
                <div className="relative h-2.5 rounded-sm overflow-hidden bg-secondary/20">
                  <motion.div
                    animate={{ width: `${freeW}%` }}
                    transition={{ duration: 0.4, delay: y * 0.04 }}
                    className="absolute inset-y-0 left-0 rounded-sm bg-green-500/50"
                  />
                </div>
                <div className="relative h-2.5 rounded-sm overflow-hidden bg-secondary/20">
                  <motion.div
                    animate={{ width: `${taxW}%` }}
                    transition={{ duration: 0.4, delay: y * 0.04 }}
                    className="absolute inset-y-0 left-0 rounded-sm bg-destructive/40"
                  />
                </div>
              </div>
              <div className="w-20 text-right">
                <span className="font-mono text-[9px] text-green-500">{free[y]}</span>
                <span className="text-[9px] text-muted-foreground/30 mx-1">/</span>
                <span className="font-mono text-[9px] text-destructive">{taxed[y]}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-4 rounded-sm bg-green-500/50" />
          <span className="text-[10px] text-muted-foreground">{labels.freeMarket}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-4 rounded-sm bg-destructive/40" />
          <span className="text-[10px] text-muted-foreground">{labels.withTax}</span>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-green-500/20 bg-green-500/5 px-3 py-2.5 text-center">
          <TreePine className="h-3.5 w-3.5 mx-auto text-green-500 mb-1" />
          <p className="font-mono text-sm font-bold text-green-500">{free[years]}</p>
          <p className="text-[9px] text-muted-foreground">{labels.freeMarket}</p>
        </div>
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-center">
          <Scissors className="h-3.5 w-3.5 mx-auto text-destructive mb-1" />
          <p className="font-mono text-sm font-bold text-destructive">{taxed[years]}</p>
          <p className="text-[9px] text-muted-foreground">{labels.withTax}</p>
        </div>
        <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2.5 text-center">
          <TrendingUp className="h-3.5 w-3.5 mx-auto text-amber-500 mb-1" />
          <p className="font-mono text-sm font-bold text-amber-500">{lostPct}%</p>
          <p className="text-[9px] text-muted-foreground">{labels.lostGrowth}</p>
        </div>
      </div>

      {/* Explanation */}
      <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.explanation}
        </p>
      </div>
    </div>
  );
}
