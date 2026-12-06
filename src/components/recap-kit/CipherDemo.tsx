"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  Input,
  Label,
  Slider,
  ToggleGroup,
  ToggleGroupItem,
} from "ues-ui";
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
    <Card className={cn("space-y-5", className)}>
      <CardContent className="space-y-5 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {labels.title}
        </p>

        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          value={mode}
          onValueChange={(v) => {
            if (v === "encrypt" || v === "decrypt") setMode(v);
          }}
        >
          <ToggleGroupItem value="encrypt" className="gap-1.5 text-xs">
            <Lock className="h-3 w-3" />
            {labels.encryptBtn}
          </ToggleGroupItem>
          <ToggleGroupItem value="decrypt" className="gap-1.5 text-xs">
            <Unlock className="h-3 w-3" />
            {labels.decryptBtn}
          </ToggleGroupItem>
        </ToggleGroup>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <div className="space-y-1.5">
            <Label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {labels.inputLabel}
            </Label>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={labels.placeholder}
              className="font-mono"
              maxLength={30}
            />
          </div>
          <div className="min-w-[140px] space-y-2">
            <Label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {labels.keyLabel} (n = {key})
            </Label>
            <Slider
              min={1}
              max={25}
              step={1}
              value={[key]}
              onValueChange={(v) => setKey(v[0] ?? 3)}
            />
          </div>
        </div>

        {letterPairs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {letterPairs.map((pair, i) => (
              <motion.div
                key={`${pair.original}-${i}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-1 rounded-lg border border-border bg-secondary px-2.5 py-1.5"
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

        <div className="space-y-1.5">
          <Label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {labels.outputLabel}
          </Label>
          <div className="rounded-lg border border-primary/20 bg-brand-subtle px-4 py-3 font-mono text-sm font-bold text-primary break-all">
            {output || "…"}
          </div>
        </div>

        <div className="space-y-2 rounded-lg border border-border bg-secondary px-4 py-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {labels.explanation}
          </p>
          <p className="text-xs leading-relaxed text-destructive/80 italic">
            {labels.limitation}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}