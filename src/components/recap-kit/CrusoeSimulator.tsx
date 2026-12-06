"use client";

import { Button } from "ues-ui";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Fish,
  Clock,
  Wrench,
  Utensils,
  PiggyBank,
  TrendingUp,
  CloudLightning,
} from "lucide-react";

interface CrusoeState {
  day: number;
  storage: number;
  techLevel: number;
}

const CONSUMPTION = 7;

const TECH = [
  { name: "Manos", icon: "hand", production: 10, cost: 0 },
  { name: "Red de pesca", icon: "net", production: 15, cost: 20 },
  { name: "Bote de pesca", icon: "boat", production: 25, cost: 50 },
];

interface CrusoeSimulatorProps {
  className?: string;
  onComplete?: () => void;
}

export default function CrusoeSimulator({
  className,
  onComplete,
}: CrusoeSimulatorProps) {
  const [state, setState] = useState<CrusoeState>({
    day: 1,
    storage: 0,
    techLevel: 0,
  });
  const [message, setMessage] = useState("Dia 1. Estas solo en la isla. Que haras?");
  const [messageType, setMessageType] = useState<"info" | "success" | "danger">("info");
  const [isStorm, setIsStorm] = useState(false);

  const tech = TECH[state.techLevel];
  const canUpgrade = state.techLevel < 2 && state.storage >= TECH[state.techLevel + 1]?.cost;
  const maxTech = state.techLevel >= 2;

  function doAction(action: "consume" | "save") {
    const production = tech.production;
    let fishCaught = production;
    let storm = false;

    if (Math.random() < 0.2) {
      fishCaught = Math.floor(production / 2);
      storm = true;
      setIsStorm(true);
      setTimeout(() => setIsStorm(false), 1000);
    }

    if (action === "consume") {
      setState((prev) => ({ ...prev, day: prev.day + 1 }));
      setMessage(
        storm
          ? `Tormenta! Solo pescaste ${fishCaught}. Te lo comiste todo. Sin ahorros.`
          : `Pescaste ${fishCaught} y te lo comiste todo. Sin ahorros.`
      );
      setMessageType("danger");
    } else {
      setState((prev) => {
        if (fishCaught >= CONSUMPTION) {
          const surplus = fishCaught - CONSUMPTION;
          const newMsg = storm
            ? `Tormenta! Solo ${fishCaught} peces. Comiste ${CONSUMPTION}, ahorraste ${surplus}.`
            : `Pescaste ${fishCaught}. Comiste ${CONSUMPTION}, ahorraste ${surplus}.`;
          setMessage(newMsg);
          setMessageType(surplus > 0 ? "success" : "info");
          return { ...prev, day: prev.day + 1, storage: prev.storage + surplus };
        } else {
          const deficit = CONSUMPTION - fishCaught;
          if (prev.storage >= deficit) {
            setMessage(
              `Tormenta! Solo ${fishCaught} peces. Usaste ${deficit} de tus ahorros para sobrevivir.`
            );
            setMessageType("info");
            return { ...prev, day: prev.day + 1, storage: prev.storage - deficit };
          } else {
            setMessage("Hambruna! No tienes suficientes ahorros. Empezando de nuevo...");
            setMessageType("danger");
            return { day: 1, storage: 0, techLevel: prev.techLevel };
          }
        }
      });
    }
  }

  function upgrade() {
    if (!canUpgrade) return;
    const nextTech = TECH[state.techLevel + 1];
    setState((prev) => ({
      ...prev,
      storage: prev.storage - nextTech.cost,
      techLevel: prev.techLevel + 1,
    }));
    setMessage(`Inversion exitosa! Ahora tienes: ${nextTech.name}. Produccion: ${nextTech.production} peces/dia.`);
    setMessageType("success");
    if (state.techLevel + 1 >= 2 && onComplete) {
      onComplete();
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/50 bg-card/50",
        isStorm && "animate-shake",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 px-5 py-3">
        <div className="flex items-center gap-2">
          <Fish className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Simulador de Crusoe
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> Dia {state.day}
          </span>
          <span className="flex items-center gap-1">
            <Fish className="h-3 w-3" /> {state.storage} ahorrados
          </span>
        </div>
      </div>

      {/* Tech status */}
      <div className="mx-5 mt-4 rounded-lg border border-border/50 bg-secondary/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Tecnologia: <span className="text-primary">{tech.name}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Produccion: {tech.production} peces/dia
            </p>
          </div>
          <Wrench className="h-5 w-5 text-muted-foreground/40" />
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3 px-5 pt-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => doAction("consume")}
          className="flex flex-col items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-4 text-center transition-colors hover:bg-destructive/10"
        >
          <Utensils className="h-5 w-5 text-destructive" />
          <span className="text-xs font-semibold text-destructive">
            Alta Preferencia Temporal
          </span>
          <span className="text-[10px] text-muted-foreground">
            Comer todo inmediatamente
          </span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => doAction("save")}
          className="flex flex-col items-center gap-2 rounded-lg border border-success/30 bg-success/5 px-4 py-4 text-center transition-colors hover:bg-success/10"
        >
          <PiggyBank className="h-5 w-5 text-success" />
          <span className="text-xs font-semibold text-success">
            Baja Preferencia Temporal
          </span>
          <span className="text-[10px] text-muted-foreground">
            Comer {CONSUMPTION}, ahorrar el resto
          </span>
        </motion.button>
      </div>

      {/* Upgrade */}
      <div className="px-5 pt-3">
        {maxTech ? (
          <div className="flex items-center justify-center gap-2 rounded-lg border border-success/30 bg-success/10 py-3 text-xs font-semibold text-success">
            <TrendingUp className="h-4 w-4" />
            Tecnologia maxima alcanzada!
          </div>
        ) : (
          <Button type="button"
            onClick={upgrade}
            disabled={!canUpgrade}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-lg py-3 text-xs font-semibold transition-all",
              canUpgrade
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
            )}
          >
            <TrendingUp className="h-4 w-4" />
            Invertir en {TECH[state.techLevel + 1]?.name} (Costo:{" "}
            {TECH[state.techLevel + 1]?.cost} peces)
          </Button>
        )}
      </div>

      {/* Message */}
      <div className="px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed",
              messageType === "info" && "border-border/50 bg-secondary/30 text-muted-foreground",
              messageType === "success" && "border-success/30 bg-success/5 text-success",
              messageType === "danger" && "border-destructive/30 bg-destructive/5 text-destructive"
            )}
          >
            {isStorm && <CloudLightning className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
            <span>{message}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
