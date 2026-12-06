"use client";

import { useMemo } from "react";
import { Progress, Stepper, type Step } from "ues-ui";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  label: string;
}

interface ProgressCheckpointProps {
  sections: Section[];
  completedSections: string[];
  progressLabel?: string;
  className?: string;
}

export default function ProgressCheckpoint({
  sections,
  completedSections,
  progressLabel = "Progreso",
  className,
}: ProgressCheckpointProps) {
  const progress =
    sections.length === 0
      ? 0
      : (completedSections.length / sections.length) * 100;

  const steps: Step[] = useMemo(() => {
    const firstIncomplete = sections.findIndex(
      (s) => !completedSections.includes(s.id)
    );

    return sections.map((section, index) => {
      const done = completedSections.includes(section.id);
      let status: Step["status"] = "upcoming";
      if (done) status = "complete";
      else if (firstIncomplete === index) status = "current";

      return {
        label: section.label,
        status,
      };
    });
  }, [sections, completedSections]);

  return (
    <div className={cn("w-full space-y-6", className)}>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{progressLabel}</span>
          <span>
            {completedSections.length}/{sections.length} — {Math.round(progress)}
            %
          </span>
        </div>
        <Progress value={progress} />
      </div>

      <div className="overflow-x-auto pb-1">
        <Stepper
          className="min-w-max sm:min-w-0"
          steps={steps}
          aria-label="Progreso por sección"
        />
      </div>
    </div>
  );
}