"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlockVisualizerProps {
  congestion?: number;
  showAccelerated?: boolean;
  className?: string;
}

const GRID_SIZE = 100;

function generateGrid(congestion: number, accelerated: boolean) {
  const cells: string[] = [];
  const limit = Math.round((congestion / 100) * GRID_SIZE);

  for (let i = 0; i < GRID_SIZE; i++) {
    if (accelerated && i < 12) {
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
  empty: "bg-muted/30",
};

export default function BlockVisualizer({
  congestion = 80,
  showAccelerated = false,
  className,
}: BlockVisualizerProps) {
  const [cells, setCells] = useState<string[]>([]);

  const regenerate = useCallback(() => {
    setCells(generateGrid(congestion, showAccelerated));
  }, [congestion, showAccelerated]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  return (
    <div className={cn("rounded-xl border border-border/50 bg-card/30 overflow-hidden", className)}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
        <span className="text-[10px] font-mono text-muted-foreground">Next Block Template</span>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-mono text-muted-foreground">Mining...</span>
        </div>
      </div>

      <div className="grid grid-cols-10 gap-[2px] p-3">
        {cells.map((type, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: i * 0.003 }}
            className={cn(
              "aspect-square rounded-[2px] transition-colors",
              COLOR_MAP[type]
            )}
          />
        ))}
      </div>

      <div className="flex items-center justify-between px-4 py-2 border-t border-border/50">
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-blue-500" /> Low fee</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-orange-500" /> Med</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-red-500" /> High</span>
          {showAccelerated && (
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-purple-600" /> Accelerated</span>
          )}
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">
          {congestion}% full
        </span>
      </div>
    </div>
  );
}
