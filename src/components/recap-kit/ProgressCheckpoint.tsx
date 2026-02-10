"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  label: string;
}

interface ProgressCheckpointProps {
  sections: Section[];
  completedSections: string[];
  className?: string;
}

export default function ProgressCheckpoint({
  sections,
  completedSections,
  className,
}: ProgressCheckpointProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sections.length === 0) return;
    const pct = (completedSections.length / sections.length) * 100;
    setProgress(pct);
  }, [completedSections, sections]);

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Progreso</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Section checkpoints */}
      <div className="flex items-center justify-between gap-1">
        {sections.map((section, i) => {
          const done = completedSections.includes(section.id);
          return (
            <div key={section.id} className="flex flex-col items-center gap-1.5">
              <motion.div
                className={cn(
                  "h-3 w-3 rounded-full border-2 transition-colors",
                  done
                    ? "border-primary bg-primary"
                    : "border-muted-foreground/30 bg-transparent"
                )}
                animate={done ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
              />
              <span
                className={cn(
                  "text-[10px] max-w-[60px] text-center leading-tight",
                  done ? "text-foreground" : "text-muted-foreground/50"
                )}
              >
                {section.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
