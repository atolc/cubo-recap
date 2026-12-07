"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
      className={cn("cursor-pointer", className)}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Keeps the definition in the static HTML for crawlers while the card is unflipped */}
      {!flipped && <p hidden>{back}</p>}
      <AnimatePresence mode="wait" initial={false}>
        {!flipped ? (
          <motion.div
            key="front"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-border/50 bg-card/80 p-6"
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
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0, rotateY: -90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: 90 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-primary/20 bg-primary/5 p-6"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                {backLabel}
              </span>
              <RotateCcw className="h-3.5 w-3.5 text-muted-foreground/40" />
            </div>
            <p className="text-sm leading-relaxed text-foreground">{back}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
