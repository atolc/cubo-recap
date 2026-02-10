"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, HelpCircle, Lock } from "lucide-react";
import VictoryConfetti from "./VictoryConfetti";

interface QuizOption {
  label: string;
  value: string;
}

interface MiniQuizProps {
  question: string;
  options: QuizOption[];
  correctValue: string;
  explanation?: string;
  onCorrect?: () => void;
  className?: string;
}

export default function MiniQuiz({
  question,
  options,
  correctValue,
  explanation,
  onCorrect,
  className,
}: MiniQuizProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [shakeWrong, setShakeWrong] = useState(false);

  const isCorrect = answered && selected === correctValue;

  function handleSelect(value: string) {
    if (answered) return;
    setSelected(value);
  }

  function handleSubmit() {
    if (!selected) return;
    setAnswered(true);

    if (selected === correctValue) {
      setShowConfetti(true);
      if (onCorrect) onCorrect();
    } else {
      setShakeWrong(true);
      setTimeout(() => setShakeWrong(false), 600);
    }
  }

  function handleRetry() {
    setSelected(null);
    setAnswered(false);
    setShakeWrong(false);
  }

  return (
    <>
      <VictoryConfetti trigger={showConfetti} />
      <motion.div
        className={cn(
          "relative overflow-hidden rounded-xl border bg-card/50",
          !answered && "border-border/50",
          isCorrect && "border-success/30",
          answered && !isCorrect && "border-destructive/30",
          shakeWrong && "animate-shake",
          className
        )}
        layout
      >
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-border/50 px-5 py-3">
          <HelpCircle className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Quiz
          </span>
          {!answered && !isCorrect && (
            <div className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground/60">
              <Lock className="h-3 w-3" />
              <span>Responde para continuar</span>
            </div>
          )}
        </div>

        {/* Question */}
        <div className="px-5 pt-4 pb-2">
          <p className="text-sm font-medium leading-relaxed text-foreground">
            {question}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2 px-5 pb-4">
          {options.map((opt) => {
            const isThis = selected === opt.value;
            const thisCorrect = answered && opt.value === correctValue;
            const thisWrong = answered && isThis && opt.value !== correctValue;

            return (
              <motion.button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                whileTap={!answered ? { scale: 0.98 } : {}}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all",
                  !answered &&
                    !isThis &&
                    "border-border/50 hover:border-primary/30 hover:bg-primary/5",
                  !answered &&
                    isThis &&
                    "border-primary/50 bg-primary/10 text-primary",
                  thisCorrect &&
                    "border-success/50 bg-success/10 text-success",
                  thisWrong &&
                    "border-destructive/50 bg-destructive/10 text-destructive",
                  answered &&
                    !thisCorrect &&
                    !thisWrong &&
                    "border-border/30 opacity-40"
                )}
              >
                <div
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold",
                    !answered && isThis && "border-primary bg-primary text-primary-foreground",
                    !answered && !isThis && "border-muted-foreground/30",
                    thisCorrect && "border-success bg-success text-success-foreground",
                    thisWrong && "border-destructive bg-destructive text-white"
                  )}
                >
                  {thisCorrect && <CheckCircle2 className="h-3 w-3" />}
                  {thisWrong && <XCircle className="h-3 w-3" />}
                </div>
                <span>{opt.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Explanation */}
        <AnimatePresence>
          {answered && explanation && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-border/50"
            >
              <div className="px-5 py-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {explanation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <div className="flex items-center gap-3 border-t border-border/50 px-5 py-3">
          {!answered ? (
            <button
              onClick={handleSubmit}
              disabled={!selected}
              className={cn(
                "rounded-lg px-4 py-1.5 text-xs font-medium transition-all",
                selected
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              Comprobar
            </button>
          ) : !isCorrect ? (
            <button
              onClick={handleRetry}
              className="rounded-lg bg-secondary px-4 py-1.5 text-xs font-medium text-secondary-foreground hover:opacity-90 transition-all"
            >
              Reintentar
            </button>
          ) : (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-medium text-success"
            >
              Excelente
            </motion.span>
          )}
        </div>
      </motion.div>
    </>
  );
}
