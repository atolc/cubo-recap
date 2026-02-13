"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HalvingChartProps {
  labels: {
    title: string;
    epoch: string;
    reward: string;
    totalSupply: string;
    sats: string;
    btc: string;
    year: string;
    remaining: string;
    maxSupply: string;
    halvingExplanation: string;
    convergence: string;
  };
  className?: string;
}

interface EpochData {
  epoch: number;
  reward: number;
  cumulative: number;
  approxYear: number;
}

function generateEpochs(): EpochData[] {
  const epochs: EpochData[] = [];
  let cumulative = 0;
  const baseReward = 50 * 1e8;
  for (let i = 0; i < 10; i++) {
    const reward = Math.floor(baseReward / Math.pow(2, i));
    if (reward === 0) break;
    const blocksInEpoch = 210_000;
    cumulative += blocksInEpoch * reward;
    epochs.push({
      epoch: i,
      reward,
      cumulative,
      approxYear: 2009 + i * 4,
    });
  }
  return epochs;
}

const MAX_SUPPLY = 2_100_000_000_000_000;

export default function HalvingChart({
  labels,
  className,
}: HalvingChartProps) {
  const epochs = useMemo(() => generateEpochs(), []);
  const [hoveredEpoch, setHoveredEpoch] = useState<number | null>(null);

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

      {/* Visual bar chart */}
      <div className="space-y-1.5">
        {epochs.map((ep) => {
          const pct = (ep.cumulative / MAX_SUPPLY) * 100;
          const rewardPct = ((210_000 * ep.reward) / MAX_SUPPLY) * 100;
          const isHovered = hoveredEpoch === ep.epoch;
          return (
            <div
              key={ep.epoch}
              className="group"
              onMouseEnter={() => setHoveredEpoch(ep.epoch)}
              onMouseLeave={() => setHoveredEpoch(null)}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 text-right font-mono text-[10px] text-muted-foreground/60">
                  ~{ep.approxYear}
                </span>
                <div className="flex-1 h-5 relative rounded-md overflow-hidden bg-secondary/30 border border-border/30">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: ep.epoch * 0.1 }}
                    className="absolute inset-y-0 left-0 rounded-md bg-amber-500/20"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rewardPct}%` }}
                    transition={{ duration: 0.6, delay: ep.epoch * 0.1 + 0.2 }}
                    className={cn(
                      "absolute inset-y-0 rounded-md transition-colors",
                      isHovered ? "bg-amber-500/60" : "bg-amber-500/40"
                    )}
                    style={{ left: `${pct - rewardPct}%` }}
                  />
                </div>
                <span className="w-24 text-right font-mono text-[10px] text-muted-foreground">
                  {(ep.reward / 1e8).toFixed(ep.reward < 1e8 ? 4 : 2)} {labels.btc}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hovered epoch detail */}
      {hoveredEpoch !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3 grid grid-cols-2 gap-3"
        >
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              {labels.epoch}
            </p>
            <p className="font-mono text-sm text-amber-500 font-bold">
              #{hoveredEpoch}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              {labels.reward}
            </p>
            <p className="font-mono text-sm text-foreground">
              {(epochs[hoveredEpoch].reward / 1e8).toFixed(
                epochs[hoveredEpoch].reward < 1e8 ? 4 : 2
              )}{" "}
              {labels.btc}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              {labels.totalSupply}
            </p>
            <p className="font-mono text-sm text-foreground">
              {(epochs[hoveredEpoch].cumulative / 1e8).toLocaleString()}{" "}
              {labels.btc}
            </p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              ~ {labels.year}
            </p>
            <p className="font-mono text-sm text-foreground">
              {epochs[hoveredEpoch].approxYear}
            </p>
          </div>
        </motion.div>
      )}

      {/* Max supply */}
      <div className="flex items-center justify-between rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-2.5">
        <span className="text-xs font-semibold text-amber-500">
          {labels.maxSupply}
        </span>
        <span className="font-mono text-sm font-bold text-amber-500">
          21,000,000 {labels.btc}
        </span>
      </div>

      {/* Explanation */}
      <div className="space-y-2 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.halvingExplanation}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground italic">
          {labels.convergence}
        </p>
      </div>
    </div>
  );
}
