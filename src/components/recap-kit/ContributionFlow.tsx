"use client";

import { Button } from "ues-ui";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileSearch,
  Award,
  Lightbulb,
  Zap,
  RefreshCw,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ContributionStepLabels {
  step1: string;
  step1Desc: string;
  step2: string;
  step2Desc: string;
  step3: string;
  step3Desc: string;
  step4: string;
  step4Desc: string;
  step5: string;
  step5Desc: string;
  nextStep: string;
  reset: string;
}

interface ContributionFlowProps {
  labels: ContributionStepLabels;
  onComplete?: () => void;
  className?: string;
}

const STEPS = [
  { icon: FileSearch, color: "text-primary border-primary/30 bg-primary/5" },
  { icon: Award, color: "text-amber-500 border-amber-500/30 bg-amber-500/5" },
  { icon: Lightbulb, color: "text-cyan-500 border-cyan-500/30 bg-cyan-500/5" },
  { icon: Zap, color: "text-green-500 border-green-500/30 bg-green-500/5" },
  { icon: RefreshCw, color: "text-purple-500 border-purple-500/30 bg-purple-500/5" },
];

export default function ContributionFlow({
  labels,
  onComplete,
  className,
}: ContributionFlowProps) {
  const [step, setStep] = useState(0);

  const stepLabels: [string, string][] = [
    [labels.step1, labels.step1Desc],
    [labels.step2, labels.step2Desc],
    [labels.step3, labels.step3Desc],
    [labels.step4, labels.step4Desc],
    [labels.step5, labels.step5Desc],
  ];

  const handleNext = useCallback(() => {
    if (step < 4) {
      setStep((s) => s + 1);
    }
    if (step === 3 && onComplete) {
      onComplete();
    }
  }, [step, onComplete]);

  const handleReset = useCallback(() => {
    setStep(0);
  }, []);

  const currentConfig = STEPS[step];
  const Icon = currentConfig.icon;

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/30 p-5 space-y-5",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Camino del contribuidor
      </p>

      {/* Progress dots */}
      <div className="flex items-center justify-between gap-1">
        {STEPS.map((_, i) => (
          <div key={i} className="flex items-center flex-1">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-all",
                i < step && "border-primary/50 bg-primary/10 text-primary",
                i === step && "border-orange-500/50 bg-orange-500/10 text-orange-600 dark:text-orange-400",
                i > step && "border-border/50 bg-secondary/30 text-muted-foreground"
              )}
            >
              {i < step ? "✓" : i + 1}
            </div>
            {i < 4 && <div className="flex-1 h-0.5 mx-1 bg-border/50 rounded" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.25 }}
          className="rounded-lg border border-orange-500/20 bg-orange-500/5 px-5 py-4 space-y-3"
        >
          <div className="flex items-center gap-3">
            <Icon className="h-5 w-5 shrink-0" />
            <h3 className="text-sm font-semibold">
              {stepLabels[step][0]}
            </h3>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {stepLabels[step][1]}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3">
        <Button type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary/50"
        >
          <RotateCcw className="h-3 w-3" />
          {labels.reset}
        </Button>
        {step < 4 && (
          <Button type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            {labels.nextStep}
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
