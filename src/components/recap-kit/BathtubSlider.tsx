"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Server, Smartphone, Building2, Users } from "lucide-react";
import { Slider } from "ues-ui";
import { cn } from "@/lib/utils";

interface BathtubSliderProps {
  labels: {
    title: string;
    blockSize: string;
    tiny: string;
    huge: string;
    sendCost: string;
    receiveCost: string;
    custodyKeys: string;
    verifyNodes: string;
    leftTitle: string;
    leftDesc: string;
    rightTitle: string;
    rightDesc: string;
    sweetSpot: string;
    sweetSpotDesc: string;
  };
  className?: string;
}

export default function BathtubSlider({
  labels,
  className,
}: BathtubSliderProps) {
  const [blockSize, setBlockSize] = useState(50);

  const sendCostPct = Math.max(5, 100 - blockSize);
  const receiveCostPct = Math.max(5, blockSize);

  const keyHolders =
    blockSize < 30
      ? "~10"
      : blockSize < 60
        ? "1K–1M"
        : blockSize < 80
          ? "1M–100M"
          : "7B+";

  const verifyNodes =
    blockSize < 30
      ? "7B+"
      : blockSize < 60
        ? "1M–100M"
        : blockSize < 80
          ? "1K–10K"
          : "~10";

  const regime =
    blockSize < 25
      ? "left"
      : blockSize > 75
        ? "right"
        : "center";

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

      {/* Slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-semibold text-muted-foreground">
            {labels.tiny}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.blockSize}
          </span>
          <span className="text-[10px] font-semibold text-muted-foreground">
            {labels.huge}
          </span>
        </div>
        <Slider
          min={5}
          max={95}
          step={1}
          value={[blockSize]}
          onValueChange={(v) => setBlockSize(v[0] ?? 50)}
          className="w-full"
        />
      </div>

      {/* Bathtub visual */}
      <div className="relative h-28 rounded-xl border border-border/50 bg-secondary/20 overflow-hidden">
        {/* Send cost bar (left side high) */}
        <motion.div
          animate={{ height: `${sendCostPct}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="absolute left-0 bottom-0 w-1/2 bg-destructive/15 border-r border-border/30"
        >
          <div className="absolute inset-x-0 top-2 text-center">
            <p className="text-[9px] font-semibold text-destructive/80">
              {labels.sendCost}
            </p>
            <p className="font-mono text-[10px] text-destructive/60">
              {sendCostPct}%
            </p>
          </div>
        </motion.div>
        {/* Receive cost bar (right side high) */}
        <motion.div
          animate={{ height: `${receiveCostPct}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="absolute right-0 bottom-0 w-1/2 bg-primary/15"
        >
          <div className="absolute inset-x-0 top-2 text-center">
            <p className="text-[9px] font-semibold text-primary/80">
              {labels.receiveCost}
            </p>
            <p className="font-mono text-[10px] text-primary/60">
              {receiveCostPct}%
            </p>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              {labels.custodyKeys}
            </p>
            <p className="font-mono text-xs font-semibold text-foreground">
              {keyHolders}
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2.5 flex items-center gap-2">
          <Server className="h-4 w-4 text-muted-foreground shrink-0" />
          <div>
            <p className="text-[10px] text-muted-foreground/60 uppercase">
              {labels.verifyNodes}
            </p>
            <p className="font-mono text-xs font-semibold text-foreground">
              {verifyNodes}
            </p>
          </div>
        </div>
      </div>

      {/* Regime info */}
      {regime === "left" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3"
        >
          <div className="flex items-start gap-2">
            <Building2 className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-destructive">
                {labels.leftTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                {labels.leftDesc}
              </p>
            </div>
          </div>
        </motion.div>
      )}
      {regime === "right" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3"
        >
          <div className="flex items-start gap-2">
            <Server className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-primary">
                {labels.rightTitle}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                {labels.rightDesc}
              </p>
            </div>
          </div>
        </motion.div>
      )}
      {regime === "center" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3"
        >
          <div className="flex items-start gap-2">
            <Users className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-green-500">
                {labels.sweetSpot}
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                {labels.sweetSpotDesc}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
