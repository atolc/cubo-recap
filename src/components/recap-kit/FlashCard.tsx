"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RotateCcw } from "lucide-react";

interface FlashCardProps {
  front: string;
  back: string;
  frontLabel?: string;
  backLabel?: string;
  className?: string;
}

export default function FlashCard({
  front,
  back,
  frontLabel = "Concepto",
  backLabel = "Definicion",
  className,
}: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={cn("perspective-[1000px] cursor-pointer", className)}
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        className="relative w-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className="rounded-xl border border-border/50 bg-card/80 p-6"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
              {frontLabel}
            </span>
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground/40" />
          </div>
          <p className="text-sm font-medium leading-relaxed text-foreground">
            {front}
          </p>
          <p className="mt-3 text-[10px] text-muted-foreground/50">
            Click para revelar
          </p>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-xl border border-primary/20 bg-primary/5 p-6"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
              {backLabel}
            </span>
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground/40" />
          </div>
          <p className="text-sm leading-relaxed text-foreground">{back}</p>
        </div>
      </motion.div>
    </div>
  );
}
