"use client";

import { Button } from "ues-ui";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, RotateCcw, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = 0 | 1 | 2 | 3 | 4 | 5;

interface LightningRouteDemoProps {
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
    privacyNote: string;
  };
  onComplete?: () => void;
  className?: string;
}

const NODES = [
  { id: "alice", label: "Alice", emoji: "👩", x: 10, y: 50 },
  { id: "bob", label: "Bob", emoji: "👨", x: 30, y: 20 },
  { id: "carlos", label: "Carlos", emoji: "🧑", x: 50, y: 70 },
  { id: "diana", label: "Diana", emoji: "👩‍💼", x: 70, y: 30 },
  { id: "zoe", label: "Zoe", emoji: "🧑‍🎤", x: 90, y: 55 },
];

const CHANNELS = [
  { from: "alice", to: "bob" },
  { from: "alice", to: "carlos" },
  { from: "bob", to: "diana" },
  { from: "carlos", to: "diana" },
  { from: "diana", to: "zoe" },
];

const ROUTE = ["alice", "bob", "diana", "zoe"];

export default function LightningRouteDemo({
  labels,
  onComplete,
  className,
}: LightningRouteDemoProps) {
  const [step, setStep] = useState<Step>(0);

  const handleNext = useCallback(() => {
    if (step < 5) {
      setStep((s) => (s + 1) as Step);
    }
    if (step === 4 && onComplete) {
      onComplete();
    }
  }, [step, onComplete]);

  const handleReset = useCallback(() => {
    setStep(0);
  }, []);

  const stepData = [
    { label: labels.step0, desc: labels.step0Desc, icon: <Zap className="h-4 w-4 text-amber-500" /> },
    { label: labels.step1, desc: labels.step1Desc, icon: <Zap className="h-4 w-4 text-primary" /> },
    { label: labels.step2, desc: labels.step2Desc, icon: <Zap className="h-4 w-4 text-cyan-500" /> },
    { label: labels.step3, desc: labels.step3Desc, icon: <Zap className="h-4 w-4 text-green-500" /> },
    { label: labels.step4, desc: labels.step4Desc, icon: <EyeOff className="h-4 w-4 text-purple-500" /> },
    { label: labels.step5, desc: labels.step5Desc, icon: <Eye className="h-4 w-4 text-green-500" /> },
  ];

  const isNodeActive = (nodeId: string) => {
    if (step === 0) return nodeId === "alice" || nodeId === "zoe";
    if (step >= 1 && step <= 3) {
      const hopIdx = step;
      return ROUTE[hopIdx - 1] === nodeId || ROUTE[hopIdx] === nodeId;
    }
    return ROUTE.includes(nodeId);
  };

  const isChannelActive = (from: string, to: string) => {
    if (step === 0) return false;
    if (step >= 1 && step <= 3) {
      const hopFrom = ROUTE[step - 1];
      const hopTo = ROUTE[step];
      return (
        (from === hopFrom && to === hopTo) ||
        (from === hopTo && to === hopFrom)
      );
    }
    if (step >= 4) {
      for (let i = 0; i < ROUTE.length - 1; i++) {
        const a = ROUTE[i];
        const b = ROUTE[i + 1];
        if ((from === a && to === b) || (from === b && to === a)) return true;
      }
    }
    return false;
  };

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

      {/* Network graph */}
      <div className="relative h-40 rounded-xl border border-border/50 bg-secondary/10 overflow-hidden">
        {/* Channels */}
        <svg className="absolute inset-0 w-full h-full">
          {CHANNELS.map((ch) => {
            const fromNode = NODES.find((n) => n.id === ch.from)!;
            const toNode = NODES.find((n) => n.id === ch.to)!;
            const active = isChannelActive(ch.from, ch.to);
            return (
              <line
                key={`${ch.from}-${ch.to}`}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke={active ? "oklch(0.7 0.18 80)" : "oklch(0.3 0.01 260)"}
                strokeWidth={active ? 2.5 : 1}
                strokeDasharray={active ? "none" : "4 4"}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {NODES.map((node) => {
          const active = isNodeActive(node.id);
          return (
            <div
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm transition-all",
                  active
                    ? "border-amber-500/60 bg-amber-500/10 scale-110"
                    : "border-border/50 bg-secondary/50"
                )}
              >
                {node.emoji}
              </div>
              <span
                className={cn(
                  "text-[9px] font-semibold mt-0.5 transition-colors",
                  active ? "text-amber-500" : "text-muted-foreground/50"
                )}
              >
                {node.label}
              </span>
            </div>
          );
        })}

        {/* Lightning bolt animation on active channels */}
        {step >= 1 && step <= 3 && (
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute"
            style={{
              left: `${(NODES.find((n) => n.id === ROUTE[step - 1])!.x + NODES.find((n) => n.id === ROUTE[step])!.x) / 2}%`,
              top: `${(NODES.find((n) => n.id === ROUTE[step - 1])!.y + NODES.find((n) => n.id === ROUTE[step])!.y) / 2}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <Zap className="h-5 w-5 text-amber-500 drop-shadow-lg" />
          </motion.div>
        )}
      </div>

      {/* Progress */}
      <div className="flex gap-1.5">
        {stepData.map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i <= step ? "bg-amber-500" : "bg-secondary"
            )}
          />
        ))}
      </div>

      {/* Steps */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {stepData.map(
            (s, i) =>
              i <= step && (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className={cn(
                    "rounded-lg border px-4 py-3",
                    i === step
                      ? "border-amber-500/30 bg-amber-500/5"
                      : "border-border/50 bg-secondary/20 opacity-60"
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
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

      {/* Privacy note at step 4 */}
      {step >= 4 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-lg border border-purple-500/20 bg-purple-500/5 px-4 py-3"
        >
          <p className="text-xs leading-relaxed text-muted-foreground">
            <EyeOff className="inline h-3 w-3 mr-1 text-purple-500" />
            {labels.privacyNote}
          </p>
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        {step < 5 && (
          <Button type="button"
            onClick={handleNext}
            className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-black transition-all hover:opacity-90"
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
