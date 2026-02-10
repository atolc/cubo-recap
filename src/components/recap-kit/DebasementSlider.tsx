"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Landmark, Coins } from "lucide-react";

interface Era {
  maxYear: number;
  emperor: string;
  silver: number;
  description: string;
  color: string;
  glowOpacity: number;
}

const ERAS: Era[] = [
  {
    maxYear: 60,
    emperor: "Augustus / Nero",
    silver: 98,
    description: "La Edad de Oro. Dinero solido y confiable.",
    color: "oklch(0.85 0.02 260)",
    glowOpacity: 1,
  },
  {
    maxYear: 150,
    emperor: "Trajano / Adriano",
    silver: 85,
    description: "La expansion requiere fondos. Ligera degradacion comienza.",
    color: "oklch(0.7 0.02 260)",
    glowOpacity: 0.7,
  },
  {
    maxYear: 200,
    emperor: "Septimio Severo",
    silver: 50,
    description: "'Paga a los soldados, ignora al resto.' — Severo a sus hijos.",
    color: "oklch(0.55 0.05 50)",
    glowOpacity: 0.4,
  },
  {
    maxYear: 270,
    emperor: "Galieno / Claudio II",
    silver: 5,
    description: "Hiperinflacion. Los precios se disparan. Colapso civilizatorio.",
    color: "oklch(0.35 0.08 40)",
    glowOpacity: 0.15,
  },
  {
    maxYear: 301,
    emperor: "Diocleciano",
    silver: 2,
    description: "Los controles de precios fallan. Comienzan los siglos oscuros.",
    color: "oklch(0.2 0.06 30)",
    glowOpacity: 0.05,
  },
];

interface DebasementSliderProps {
  className?: string;
}

export default function DebasementSlider({ className }: DebasementSliderProps) {
  const [year, setYear] = useState(0);

  const era = ERAS.find((e) => year < e.maxYear) || ERAS[ERAS.length - 1];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/50 bg-card/50",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border/50 px-5 py-3">
        <Landmark className="h-4 w-4 text-primary" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Degradacion del Denario Romano
        </span>
      </div>

      <div className="p-5">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
          {/* Coin visual */}
          <div className="flex shrink-0 flex-col items-center gap-3">
            <motion.div
              className="relative flex h-32 w-32 items-center justify-center rounded-full border-4"
              animate={{
                borderColor: era.color,
                backgroundColor: era.color,
                boxShadow: `0 0 ${era.glowOpacity * 40}px ${era.color}`,
              }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-3 rounded-full border border-dashed border-white/20" />
              <Coins className="h-10 w-10 text-white/60" />
            </motion.div>
            <motion.p
              key={era.silver}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-2xl font-bold text-foreground font-mono"
            >
              {era.silver}%
            </motion.p>
            <p className="text-[10px] text-muted-foreground">Contenido de plata</p>
          </div>

          {/* Controls */}
          <div className="flex-1 space-y-4">
            <div>
              <label className="mb-2 block text-xs font-medium text-muted-foreground">
                Linea temporal del Imperio (0 — 300 d.C.)
              </label>
              <input
                type="range"
                min={0}
                max={300}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
              />
              <div className="mt-1 flex justify-between text-[10px] text-muted-foreground/50">
                <span>0 d.C.</span>
                <span>Ano {year} d.C.</span>
                <span>300 d.C.</span>
              </div>
            </div>

            <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
              <p className="text-xs text-muted-foreground">Emperador</p>
              <motion.p
                key={era.emperor}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm font-semibold text-foreground"
              >
                {era.emperor}
              </motion.p>
            </div>

            <motion.p
              key={era.description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs italic leading-relaxed text-muted-foreground"
            >
              {era.description}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
