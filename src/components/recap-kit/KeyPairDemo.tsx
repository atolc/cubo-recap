"use client";

import { Button } from "ues-ui";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Lock, Unlock, Send, ShieldCheck, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type DemoMode = "encrypt" | "sign";
type Step = 0 | 1 | 2 | 3 | 4;

interface KeyPairDemoProps {
  labels: {
    title: string;
    generateKeys: string;
    privateKey: string;
    publicKey: string;
    modeEncrypt: string;
    modeSign: string;
    // Encrypt flow
    encStep1: string;
    encStep2: string;
    encStep3: string;
    encStep4: string;
    // Sign flow
    sigStep1: string;
    sigStep2: string;
    sigStep3: string;
    sigStep4: string;
    nextStep: string;
    reset: string;
    encryptSummary: string;
    signSummary: string;
  };
  onComplete?: () => void;
  className?: string;
}

function pseudoHash(text: string): string {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = ((h << 5) - h + text.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(16).padStart(8, "0").toUpperCase();
}

export default function KeyPairDemo({
  labels,
  onComplete,
  className,
}: KeyPairDemoProps) {
  const [mode, setMode] = useState<DemoMode>("encrypt");
  const [step, setStep] = useState<Step>(0);
  const [keysGenerated, setKeysGenerated] = useState(false);

  const privKey = "7A3F…B91D";
  const pubKey = "02E8…4C7A";
  const message = "Hello Bob";
  const encrypted = pseudoHash(message + "enc");
  const signature = pseudoHash(message + "sig");

  const handleGenerate = useCallback(() => {
    setKeysGenerated(true);
  }, []);

  const handleNext = useCallback(() => {
    if (step < 4) {
      setStep((s) => (s + 1) as Step);
    }
    if (step === 3 && onComplete) {
      onComplete();
    }
  }, [step, onComplete]);

  const handleReset = useCallback(() => {
    setStep(0);
  }, []);

  const handleModeChange = useCallback((m: DemoMode) => {
    setMode(m);
    setStep(0);
  }, []);

  const encryptSteps = [
    {
      label: labels.encStep1,
      visual: (
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2 font-mono text-xs">
            {message}
          </div>
          <span className="text-[10px] text-muted-foreground">+</span>
          <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 font-mono text-xs text-primary">
            <Key className="inline h-3 w-3 mr-1" />
            {pubKey}
          </div>
        </div>
      ),
    },
    {
      label: labels.encStep2,
      visual: (
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-primary" />
          <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 font-mono text-xs text-primary">
            {encrypted}…
          </div>
          <span className="text-[10px] text-muted-foreground italic">
            (illegible)
          </span>
        </div>
      ),
    },
    {
      label: labels.encStep3,
      visual: (
        <div className="flex items-center gap-3">
          <Send className="h-4 w-4 text-muted-foreground" />
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2 font-mono text-xs text-muted-foreground">
            {encrypted}…
          </div>
          <span className="text-[10px] text-muted-foreground">→ Bob</span>
        </div>
      ),
    },
    {
      label: labels.encStep4,
      visual: (
        <div className="flex items-center gap-3">
          <Unlock className="h-5 w-5 text-green-500" />
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 px-3 py-2 font-mono text-xs text-green-500">
            {message}
          </div>
          <span className="text-[10px] text-muted-foreground">
            <Key className="inline h-3 w-3 mr-1" />
            {privKey}
          </span>
        </div>
      ),
    },
  ];

  const signSteps = [
    {
      label: labels.sigStep1,
      visual: (
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-2 font-mono text-xs">
            {message}
          </div>
          <span className="text-[10px] text-muted-foreground">+</span>
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 font-mono text-xs text-destructive">
            <Key className="inline h-3 w-3 mr-1" />
            {privKey}
          </div>
        </div>
      ),
    },
    {
      label: labels.sigStep2,
      visual: (
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <div className="space-y-1">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 font-mono text-xs">
              {message}
            </div>
            <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-1.5 font-mono text-[10px] text-primary">
              sig: {signature}
            </div>
          </div>
        </div>
      ),
    },
    {
      label: labels.sigStep3,
      visual: (
        <div className="flex items-center gap-3">
          <Send className="h-4 w-4 text-muted-foreground" />
          <div className="space-y-1">
            <div className="rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 font-mono text-xs">
              {message}
            </div>
            <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-1.5 font-mono text-[10px] text-primary">
              sig: {signature}
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground">→ Bob</span>
        </div>
      ),
    },
    {
      label: labels.sigStep4,
      visual: (
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-green-500" />
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 px-3 py-2 text-xs text-green-500">
            <Key className="inline h-3 w-3 mr-1" />
            {pubKey} → ✓ Verified
          </div>
        </div>
      ),
    },
  ];

  const steps = mode === "encrypt" ? encryptSteps : signSteps;
  const summaryText = mode === "encrypt" ? labels.encryptSummary : labels.signSummary;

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

      {/* Key generation */}
      {!keysGenerated ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          className="w-full rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
        >
          <Key className="inline h-4 w-4 mr-2" />
          {labels.generateKeys}
        </motion.button>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-destructive/70 mb-1">
              {labels.privateKey}
            </p>
            <p className="font-mono text-sm text-destructive">{privKey}</p>
          </div>
          <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-primary/70 mb-1">
              {labels.publicKey}
            </p>
            <p className="font-mono text-sm text-primary">{pubKey}</p>
          </div>
        </div>
      )}

      {keysGenerated && (
        <>
          {/* Mode toggle */}
          <div className="flex gap-1 rounded-lg border border-border/50 bg-secondary/30 p-1 w-fit">
            <Button type="button"
              onClick={() => handleModeChange("encrypt")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                mode === "encrypt"
                  ? "bg-card text-foreground border border-border/50"
                  : "text-muted-foreground"
              )}
            >
              <Lock className="h-3 w-3" />
              {labels.modeEncrypt}
            </Button>
            <Button type="button"
              onClick={() => handleModeChange("sign")}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                mode === "sign"
                  ? "bg-card text-foreground border border-border/50"
                  : "text-muted-foreground"
              )}
            >
              <ShieldCheck className="h-3 w-3" />
              {labels.modeSign}
            </Button>
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {steps.map((s, i) => (
              <AnimatePresence key={`${mode}-${i}`}>
                {i <= step && (
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className={cn(
                      "rounded-lg border px-4 py-3 space-y-2",
                      i === step
                        ? "border-primary/30 bg-primary/5"
                        : "border-border/50 bg-secondary/30"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                          i === step
                            ? "bg-primary/20 text-primary"
                            : "bg-secondary text-muted-foreground"
                        )}
                      >
                        {i + 1}
                      </div>
                      <p className="text-xs font-medium text-foreground">
                        {s.label}
                      </p>
                    </div>
                    {s.visual}
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            {step < 3 ? (
              <Button type="button"
                onClick={handleNext}
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                {labels.nextStep}
              </Button>
            ) : step === 3 ? (
              <Button type="button"
                onClick={handleNext}
                className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                {labels.nextStep}
              </Button>
            ) : null}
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

          {/* Summary after completion */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-green-500/20 bg-green-500/5 px-4 py-3"
            >
              <p className="text-xs leading-relaxed text-muted-foreground">
                {summaryText}
              </p>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
