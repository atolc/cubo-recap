"use client";

import { Button } from "ues-ui";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Banknote, UserCheck, AlertTriangle, Copy, ShieldOff, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type FlowStep = 0 | 1 | 2 | 3 | 4 | 5;

interface EcashFlowProps {
  labels: {
    title: string;
    step0: string;
    step0Desc: string;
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
    doubleSpendAlert: string;
    centralPointFailure: string;
  };
  onComplete?: () => void;
  className?: string;
}

export default function EcashFlow({
  labels,
  onComplete,
  className,
}: EcashFlowProps) {
  const [step, setStep] = useState<FlowStep>(0);

  const handleNext = useCallback(() => {
    if (step < 5) {
      setStep((s) => (s + 1) as FlowStep);
    }
    if (step === 4 && onComplete) {
      onComplete();
    }
  }, [step, onComplete]);

  const handleReset = useCallback(() => {
    setStep(0);
  }, []);

  const steps = [
    {
      label: labels.step0,
      desc: labels.step0Desc,
      icon: <Banknote className="h-4 w-4 text-primary" />,
      color: "border-primary/30 bg-primary/5",
      actors: (
        <div className="flex items-center gap-4">
          <Actor label="Alice" color="text-primary" />
          <Arrow />
          <Actor label="Issuer" color="text-amber-500" emoji="🏦" />
          <div className="rounded-md border border-primary/20 bg-primary/5 px-2 py-1 font-mono text-[10px] text-primary">
            $100 → IOU signed
          </div>
        </div>
      ),
    },
    {
      label: labels.step1,
      desc: labels.step1Desc,
      icon: <UserCheck className="h-4 w-4 text-green-500" />,
      color: "border-green-500/30 bg-green-500/5",
      actors: (
        <div className="flex items-center gap-4">
          <Actor label="Alice" color="text-primary" />
          <Arrow />
          <Actor label="Bob" color="text-green-500" emoji="👤" />
          <div className="rounded-md border border-green-500/20 bg-green-500/5 px-2 py-1 font-mono text-[10px] text-green-500">
            Transfer → Bob&apos;s pubkey
          </div>
        </div>
      ),
    },
    {
      label: labels.step2,
      desc: labels.step2Desc,
      icon: <UserCheck className="h-4 w-4 text-cyan-500" />,
      color: "border-cyan-500/30 bg-cyan-500/5",
      actors: (
        <div className="flex items-center gap-4 flex-wrap">
          <Actor label="Bob" color="text-green-500" emoji="👤" />
          <Arrow />
          <Actor label="Carlos" color="text-cyan-500" emoji="👤" />
          <Arrow />
          <Actor label="Eva" color="text-purple-500" emoji="👤" />
        </div>
      ),
    },
    {
      label: labels.step3,
      desc: labels.step3Desc,
      icon: <AlertTriangle className="h-4 w-4 text-destructive" />,
      color: "border-destructive/30 bg-destructive/5",
      actors: (
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <Actor label="Alice" color="text-primary" />
            <Arrow />
            <Actor label="Bob" color="text-green-500" emoji="👤" />
            <div className="rounded-md border border-green-500/20 bg-green-500/5 px-2 py-1 font-mono text-[10px] text-green-500">
              $100
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Actor label="Alice" color="text-primary" />
            <Arrow />
            <Actor label="Alice₂" color="text-destructive" emoji="👻" />
            <div className="flex items-center gap-1 rounded-md border border-destructive/20 bg-destructive/5 px-2 py-1 font-mono text-[10px] text-destructive">
              <Copy className="h-3 w-3" />
              $100 (copy!)
            </div>
          </div>
        </div>
      ),
    },
    {
      label: labels.step4,
      desc: labels.step4Desc,
      icon: <UserCheck className="h-4 w-4 text-amber-500" />,
      color: "border-amber-500/30 bg-amber-500/5",
      actors: (
        <div className="flex items-center gap-4 flex-wrap">
          <Actor label="Alice" color="text-primary" />
          <Arrow />
          <Actor label="Issuer" color="text-amber-500" emoji="🏦" />
          <Arrow />
          <Actor label="Bob" color="text-green-500" emoji="👤" />
          <div className="rounded-md border border-amber-500/20 bg-amber-500/5 px-2 py-1 font-mono text-[10px] text-amber-500">
            Co-sign ✓
          </div>
        </div>
      ),
    },
    {
      label: labels.step5,
      desc: labels.step5Desc,
      icon: <ShieldOff className="h-4 w-4 text-destructive" />,
      color: "border-destructive/30 bg-destructive/5",
      actors: (
        <div className="space-y-3">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
            <p className="text-xs font-semibold text-destructive mb-1">
              {labels.centralPointFailure}
            </p>
            <div className="flex items-center gap-3">
              <Actor label="Issuer" color="text-destructive" emoji="🏦" />
              <span className="text-destructive text-lg">✕</span>
              <span className="text-[10px] text-muted-foreground italic">
                e-Gold (2008), DigiCash (1998)
              </span>
            </div>
          </div>
        </div>
      ),
    },
  ];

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

      {/* Progress dots */}
      <div className="flex gap-1.5">
        {steps.map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i <= step ? "bg-primary" : "bg-secondary"
            )}
          />
        ))}
      </div>

      {/* Steps */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {steps.map(
            (s, i) =>
              i <= step && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className={cn(
                    "rounded-lg border px-4 py-3 space-y-3",
                    i === step ? s.color : "border-border/50 bg-secondary/20 opacity-60"
                  )}
                >
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 shrink-0">{s.icon}</div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {s.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                  {i === step && s.actors}
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

      {/* Double spend alert at step 3 */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3"
        >
          <p className="text-xs font-semibold text-destructive flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" />
            {labels.doubleSpendAlert}
          </p>
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        {step < 5 && (
          <Button type="button"
            onClick={handleNext}
            className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
          >
            {labels.nextStep}
          </Button>
        )}
        {step > 0 && (
          <Button type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" />
            {labels.reset}
          </Button>
        )}
      </div>
    </div>
  );
}

function Actor({
  label,
  color,
  emoji = "👤",
}: {
  label: string;
  color: string;
  emoji?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-base">{emoji}</span>
      <span className={cn("text-[10px] font-semibold", color)}>{label}</span>
    </div>
  );
}

function Arrow() {
  return (
    <div className="text-muted-foreground/40 text-xs">→</div>
  );
}
