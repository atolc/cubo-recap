"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CipherDemoProps {
  labels: {
    title: string;
    inputLabel: string;
    keyLabel: string;
    outputLabel: string;
    encryptBtn: string;
    decryptBtn: string;
    placeholder: string;
    explanation: string;
    limitation: string;
  };
  className?: string;
}

function caesarShift(text: string, shift: number): string {
  return text
    .split("")
    .map((ch) => {
      const upper = ch.toUpperCase();
      const code = upper.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        const shifted = ((code - 65 + ((shift % 26) + 26)) % 26) + 65;
        return ch === upper
          ? String.fromCharCode(shifted)
          : String.fromCharCode(shifted).toLowerCase();
      }
      return ch;
    })
    .join("");
}

export default function CipherDemo({ labels, className }: CipherDemoProps) {
  const [input, setInput] = useState("CAESAR");
  const [key, setKey] = useState(3);
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");

  const output = useMemo(() => {
    const shift = mode === "encrypt" ? key : -key;
    return caesarShift(input, shift);
  }, [input, key, mode]);

  const letterPairs = useMemo(() => {
    const shift = mode === "encrypt" ? key : -key;
    return input
      .toUpperCase()
      .split("")
      .filter((ch) => /[A-Z]/.test(ch))
      .slice(0, 12)
      .map((ch) => ({
        original: ch,
        shifted: caesarShift(ch, shift),
      }));
  }, [input, key, mode]);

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

      {/* Mode toggle */}
      <div className="flex gap-1 rounded-lg border border-border/50 bg-secondary/30 p-1 w-fit">
        <button
          onClick={() => setMode("encrypt")}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            mode === "encrypt"
              ? "bg-card text-foreground border border-border/50"
              : "text-muted-foreground"
          )}
        >
          <Lock className="h-3 w-3" />
          {labels.encryptBtn}
        </button>
        <button
          onClick={() => setMode("decrypt")}
          className={cn(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            mode === "decrypt"
              ? "bg-card text-foreground border border-border/50"
              : "text-muted-foreground"
          )}
        >
          <Unlock className="h-3 w-3" />
          {labels.decryptBtn}
        </button>
      </div>

      {/* Input + Key */}
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.inputLabel}
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={labels.placeholder}
            className="w-full rounded-lg border border-border/50 bg-secondary/30 px-3 py-2 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50"
            maxLength={30}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.keyLabel} (n = {key})
          </label>
          <input
            type="range"
            min={1}
            max={25}
            value={key}
            onChange={(e) => setKey(Number(e.target.value))}
            className="mt-2 w-full accent-primary"
          />
        </div>
      </div>

      {/* Letter mapping visualization */}
      {letterPairs.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {letterPairs.map((pair, i) => (
            <motion.div
              key={`${pair.original}-${i}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-1 rounded-lg border border-border/50 bg-secondary/30 px-2.5 py-1.5"
            >
              <span className="font-mono text-sm text-muted-foreground">
                {pair.original}
              </span>
              <ArrowRight className="h-3 w-3 text-primary/60" />
              <span className="font-mono text-sm font-bold text-primary">
                {pair.shifted}
              </span>
            </motion.div>
          ))}
        </div>
      )}

      {/* Output */}
      <div>
        <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {labels.outputLabel}
        </label>
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 font-mono text-sm font-bold text-primary break-all">
          {output || "…"}
        </div>
      </div>

      {/* Explanation */}
      <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 space-y-2">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.explanation}
        </p>
        <p className="text-xs leading-relaxed text-destructive/80 italic">
          {labels.limitation}
        </p>
      </div>
    </div>
  );
}
