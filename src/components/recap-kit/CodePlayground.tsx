"use client";

import { Button } from "ues-ui";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Code2 } from "lucide-react";

interface CodeSlot {
  id: string;
  options: string[];
  correctIndex: number;
}

interface CodePlaygroundProps {
  title?: string;
  language?: string;
  templateParts: string[];
  slots: CodeSlot[];
  onComplete?: () => void;
  className?: string;
}

export default function CodePlayground({
  title,
  language = "javascript",
  templateParts,
  slots,
  onComplete,
  className,
}: CodePlaygroundProps) {
  const [selections, setSelections] = useState<Record<string, number | null>>(
    () => {
      const init: Record<string, number | null> = {};
      slots.forEach((s) => (init[s.id] = null));
      return init;
    }
  );
  const [submitted, setSubmitted] = useState(false);

  const allSelected = Object.values(selections).every((v) => v !== null);
  const allCorrect =
    submitted &&
    slots.every((slot) => selections[slot.id] === slot.correctIndex);

  function handleSelect(slotId: string, optionIndex: number) {
    if (submitted) return;
    setSelections((prev) => ({ ...prev, [slotId]: optionIndex }));
  }

  function handleSubmit() {
    if (!allSelected) return;
    setSubmitted(true);
    const correct = slots.every(
      (slot) => selections[slot.id] === slot.correctIndex
    );
    if (correct && onComplete) onComplete();
  }

  function handleReset() {
    const init: Record<string, number | null> = {};
    slots.forEach((s) => (init[s.id] = null));
    setSelections(init);
    setSubmitted(false);
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/50 bg-card/50",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <Code2 className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium text-muted-foreground">
          {title || language}
        </span>
        <div className="ml-auto flex gap-1">
          <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-success/60" />
        </div>
      </div>

      {/* Code area */}
      <div className="p-4 font-mono text-sm leading-relaxed">
        {templateParts.map((part, i) => (
          <span key={`part-${i}`}>
            <span className="text-muted-foreground whitespace-pre-wrap">
              {part}
            </span>
            {i < slots.length && (
              <InlineSlot
                slot={slots[i]}
                selectedIndex={selections[slots[i].id]}
                submitted={submitted}
                onSelect={(optIdx) => handleSelect(slots[i].id, optIdx)}
              />
            )}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 border-t border-border/50 px-4 py-3">
        {!submitted ? (
          <Button type="button"
            onClick={handleSubmit}
            disabled={!allSelected}
            className={cn(
              "rounded-lg px-4 py-1.5 text-xs font-medium transition-all",
              allSelected
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            Verificar
          </Button>
        ) : (
          <>
            <AnimatePresence>
              {allCorrect ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-1.5 text-xs text-success"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="font-medium">Correcto</span>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-1.5 text-xs text-destructive"
                >
                  <XCircle className="h-4 w-4" />
                  <span className="font-medium">Revisa tu respuesta</span>
                </motion.div>
              )}
            </AnimatePresence>
            <Button type="button"
              onClick={handleReset}
              className="ml-auto rounded-lg px-4 py-1.5 text-xs font-medium bg-secondary text-secondary-foreground hover:opacity-90 transition-all"
            >
              Reintentar
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

function InlineSlot({
  slot,
  selectedIndex,
  submitted,
  onSelect,
}: {
  slot: CodeSlot;
  selectedIndex: number | null;
  submitted: boolean;
  onSelect: (idx: number) => void;
}) {
  const [open, setOpen] = useState(false);

  const isCorrect = submitted && selectedIndex === slot.correctIndex;
  const isWrong = submitted && selectedIndex !== null && selectedIndex !== slot.correctIndex;

  return (
    <span className="relative inline-block mx-1">
      <Button type="button"
        onClick={() => !submitted && setOpen(!open)}
        className={cn(
          "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium transition-all",
          !submitted && "border-primary/40 bg-primary/10 text-primary hover:bg-primary/20",
          isCorrect && "border-success/40 bg-success/10 text-success",
          isWrong && "border-destructive/40 bg-destructive/10 text-destructive animate-shake"
        )}
      >
        {selectedIndex !== null ? slot.options[selectedIndex] : "???"}
      </Button>

      <AnimatePresence>
        {open && !submitted && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-1 min-w-[120px] overflow-hidden rounded-lg border border-border bg-popover shadow-xl"
          >
            {slot.options.map((opt, idx) => (
              <Button type="button"
                key={idx}
                onClick={() => {
                  onSelect(idx);
                  setOpen(false);
                }}
                className={cn(
                  "block w-full px-3 py-1.5 text-left text-xs transition-colors hover:bg-accent",
                  selectedIndex === idx && "bg-primary/10 text-primary"
                )}
              >
                {opt}
              </Button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
