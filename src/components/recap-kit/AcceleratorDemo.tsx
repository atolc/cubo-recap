"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Zap, RotateCcw } from "lucide-react";

interface AcceleratorDemoProps {
  onAccelerate?: () => void;
  labels?: {
    title?: string;
    congestionLabel?: string;
    yourTx?: string;
    status?: string;
    pending?: string;
    waitTime?: string;
    accelerateBtn?: string;
    broadcasting?: string;
    accelerated?: string;
    confirmed?: string;
    confirmTime?: string;
    reset?: string;
    inBand?: string;
    outOfBand?: string;
    inBandDesc?: string;
    outOfBandDesc?: string;
  };
  className?: string;
}

const GRID_SIZE = 80;

function generateCells(congestion: number, accelerated: boolean): string[] {
  const cells: string[] = [];
  const limit = Math.round((congestion / 100) * GRID_SIZE);
  for (let i = 0; i < GRID_SIZE; i++) {
    if (accelerated && i < 10) {
      cells.push("purple");
    } else if (i >= limit) {
      cells.push("empty");
    } else {
      const r = Math.random();
      if (r > 0.9) cells.push("high");
      else if (r > 0.6) cells.push("medium");
      else cells.push("low");
    }
  }
  return cells;
}

const COLOR_MAP: Record<string, string> = {
  purple: "bg-purple-600",
  high: "bg-red-500",
  medium: "bg-orange-500",
  low: "bg-blue-500",
  empty: "bg-muted/20",
};

export default function AcceleratorDemo({
  onAccelerate,
  labels = {},
  className,
}: AcceleratorDemoProps) {
  const {
    title = "Mempool Accelerator",
    congestionLabel = "Network Congestion",
    yourTx = "Your Transaction",
    status = "Status",
    pending = "Pending",
    waitTime = "> 24 hours",
    accelerateBtn = "Accelerate (Out-of-Band)",
    broadcasting = "Broadcasting...",
    accelerated = "Accelerated!",
    confirmed = "Confirmed (Next Block)",
    confirmTime = "~10 min",
    reset = "Reset",
    inBand = "In-Band Fees",
    outOfBand = "Out-of-Band Fees",
    inBandDesc = "Standard fee market (sats/vB)",
    outOfBandDesc = "Direct payment to Mempool → mining pools",
  } = labels;

  const [congestion, setCongestion] = useState(80);
  const [cells, setCells] = useState<string[]>([]);
  const [phase, setPhase] = useState<"idle" | "broadcasting" | "done">("idle");

  const regenerate = useCallback(() => {
    setCells(generateCells(congestion, phase === "done"));
  }, [congestion, phase]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const handleAccelerate = () => {
    if (phase !== "idle") return;
    setPhase("broadcasting");
    setTimeout(() => {
      setPhase("done");
      onAccelerate?.();
    }, 1500);
  };

  const handleReset = () => {
    setPhase("idle");
    setCongestion(80);
  };

  return (
    <div className={cn("rounded-xl border border-border/50 bg-card/30 overflow-hidden", className)}>
      <div className="px-5 py-3 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 text-purple-500" />
          <span className="text-xs font-semibold text-foreground">{title}</span>
        </div>
        {phase === "done" && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            {reset}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:divide-x divide-border/50">
        {/* Left: Controls */}
        <div className="p-5 space-y-4">
          {/* Congestion slider */}
          <div>
            <label className="block text-[10px] font-medium text-muted-foreground mb-2">
              {congestionLabel}
            </label>
            <input
              type="range"
              min={20}
              max={100}
              value={congestion}
              onChange={(e) => {
                setCongestion(+e.target.value);
                if (phase === "done") setPhase("idle");
              }}
              className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <div className="flex justify-between text-[9px] text-muted-foreground/60 mt-1">
              <span>Low</span>
              <span>Full Blocks</span>
            </div>
          </div>

          {/* Transaction status */}
          <div className="rounded-lg border border-border/50 bg-secondary/30 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">{yourTx}</span>
              <span className="font-mono text-[10px] text-foreground">1 sat/vB</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">{status}</span>
              <AnimatePresence mode="wait">
                {phase === "idle" && (
                  <motion.span
                    key="pending"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] font-medium text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded"
                  >
                    {pending}
                  </motion.span>
                )}
                {phase === "broadcasting" && (
                  <motion.span
                    key="broadcasting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] font-medium text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded"
                  >
                    {broadcasting}
                  </motion.span>
                )}
                {phase === "done" && (
                  <motion.span
                    key="done"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] font-medium text-green-500 bg-green-500/10 px-2 py-0.5 rounded"
                  >
                    {confirmed}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">ETA</span>
              <span className={cn(
                "text-[10px] font-mono",
                phase === "done" ? "text-green-500" : "text-red-400"
              )}>
                {phase === "done" ? confirmTime : waitTime}
              </span>
            </div>
          </div>

          {/* Accelerate button */}
          <button
            onClick={handleAccelerate}
            disabled={phase !== "idle"}
            className={cn(
              "w-full rounded-lg py-3 text-xs font-semibold transition-all flex items-center justify-center gap-2",
              phase === "idle"
                ? "bg-purple-600 text-white hover:bg-purple-700"
                : phase === "broadcasting"
                ? "bg-purple-600/50 text-purple-200 cursor-wait"
                : "bg-green-600 text-white cursor-default"
            )}
          >
            <Zap className="h-3.5 w-3.5" />
            {phase === "idle" ? accelerateBtn : phase === "broadcasting" ? broadcasting : accelerated}
          </button>

          {/* Legend */}
          <div className="space-y-1.5 pt-2">
            <div className="flex items-start gap-2 text-[10px]">
              <span className="mt-0.5 h-3 w-3 shrink-0 rounded-sm bg-blue-500" />
              <span className="text-muted-foreground"><strong className="text-foreground">{inBand}:</strong> {inBandDesc}</span>
            </div>
            <div className="flex items-start gap-2 text-[10px]">
              <span className="mt-0.5 h-3 w-3 shrink-0 rounded-sm bg-purple-600" />
              <span className="text-muted-foreground"><strong className="text-foreground">{outOfBand}:</strong> {outOfBandDesc}</span>
            </div>
          </div>
        </div>

        {/* Right: Block grid */}
        <div className="p-5">
          <div className="grid grid-cols-8 gap-[3px]">
            {cells.map((type, i) => (
              <motion.div
                key={`${phase}-${i}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.15, delay: i * 0.004 }}
                className={cn(
                  "aspect-square rounded-[2px]",
                  COLOR_MAP[type]
                )}
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 text-[9px] font-mono text-muted-foreground">
            <span>{congestion}% full</span>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Mining...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
