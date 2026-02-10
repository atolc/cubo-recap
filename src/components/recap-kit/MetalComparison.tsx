"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";

interface Property {
  label: string;
  status: "good" | "bad" | "neutral";
}

interface MetalCard {
  name: string;
  subtitle: string;
  accentColor: string;
  borderColor: string;
  bgGlow: string;
  properties: Property[];
}

const METALS: MetalCard[] = [
  {
    name: "Oro",
    subtitle: "Rey de la Reserva de Valor",
    accentColor: "text-amber-500",
    borderColor: "border-amber-500/30",
    bgGlow: "bg-amber-500/10",
    properties: [
      { label: "Escasez (Alto Stock-to-Flow)", status: "good" },
      { label: "Durabilidad", status: "good" },
      { label: "Portabilidad (alta densidad de valor)", status: "good" },
      { label: "Divisibilidad (dificil para un cafe)", status: "bad" },
    ],
  },
  {
    name: "Plata",
    subtitle: "El Dinero del Pueblo",
    accentColor: "text-slate-300",
    borderColor: "border-slate-400/30",
    bgGlow: "bg-slate-400/10",
    properties: [
      { label: "Escasez moderada", status: "neutral" },
      { label: "Buena divisibilidad", status: "good" },
      { label: "Compromiso historico", status: "good" },
      { label: "Se oxida / problemas de pureza", status: "bad" },
    ],
  },
  {
    name: "Fiat / Degradacion",
    subtitle: "Sistema de Control",
    accentColor: "text-destructive",
    borderColor: "border-destructive/30",
    bgGlow: "bg-destructive/10",
    properties: [
      { label: "Oferta infinita", status: "bad" },
      { label: "Portabilidad perfecta (digital)", status: "good" },
      { label: "Control centralizado", status: "bad" },
      { label: "Exclusion financiera (KYC/AML)", status: "bad" },
    ],
  },
];

interface MetalComparisonProps {
  className?: string;
}

export default function MetalComparison({ className }: MetalComparisonProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-3", className)}>
      {METALS.map((metal, i) => (
        <motion.div
          key={metal.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className={cn(
            "relative overflow-hidden rounded-xl border bg-card/50 p-5",
            metal.borderColor
          )}
        >
          {/* Glow */}
          <div
            className={cn(
              "absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl",
              metal.bgGlow
            )}
          />

          <div className="relative">
            <h3 className="text-base font-bold text-foreground">{metal.name}</h3>
            <p
              className={cn(
                "mb-4 text-[10px] font-semibold uppercase tracking-widest",
                metal.accentColor
              )}
            >
              {metal.subtitle}
            </p>

            <ul className="space-y-2">
              {metal.properties.map((prop) => (
                <li
                  key={prop.label}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  {prop.status === "good" && (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                  )}
                  {prop.status === "bad" && (
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-destructive" />
                  )}
                  {prop.status === "neutral" && (
                    <MinusCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  )}
                  <span>{prop.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
