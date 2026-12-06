"use client";

import { Button } from "ues-ui";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Banknote,
  CreditCard,
  Bitcoin,
  ShieldCheck,
  ShieldX,
  Terminal,
} from "lucide-react";

interface LogEntry {
  text: string;
  type: "info" | "process" | "success" | "error" | "warn";
}

interface TransactionSimulatorProps {
  className?: string;
  onComplete?: () => void;
}

export default function TransactionSimulator({
  className,
  onComplete,
}: TransactionSimulatorProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    { text: "Sistema inicializado...", type: "info" },
    { text: "Esperando solicitud de transaccion...", type: "info" },
  ]);
  const [results, setResults] = useState<Record<string, "success" | "blocked" | null>>({
    cash: null,
    fiat: null,
    bitcoin: null,
  });
  const [processing, setProcessing] = useState(false);
  const consoleRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [logs]);

  function addLog(entry: LogEntry) {
    setLogs((prev) => [...prev, entry]);
  }

  async function delay(ms: number) {
    return new Promise((r) => setTimeout(r, ms));
  }

  async function simulate(type: "cash" | "fiat" | "bitcoin") {
    if (processing) return;
    setProcessing(true);

    const recipient = "Julian Assange / WikiLeaks";

    if (type === "cash") {
      addLog({ text: `Iniciando transferencia CASH a: ${recipient}...`, type: "info" });
      await delay(500);
      addLog({ text: "Entregando sobre fisico...", type: "process" });
      await delay(800);
      addLog({ text: "Transferencia completa. Sin intermediarios.", type: "success" });
      setResults((prev) => ({ ...prev, cash: "success" }));
    } else if (type === "fiat") {
      addLog({ text: `Iniciando transferencia FIAT a: ${recipient}...`, type: "info" });
      await delay(500);
      addLog({ text: "Conectando a red SWIFT...", type: "process" });
      await delay(1000);
      addLog({ text: "ALERTA: Destinatario en lista OFAC/Sanciones.", type: "error" });
      await delay(400);
      addLog({ text: "Transaccion congelada. Cuenta marcada.", type: "error" });
      setResults((prev) => ({ ...prev, fiat: "blocked" }));
    } else if (type === "bitcoin") {
      addLog({ text: `Iniciando transferencia BITCOIN a: ${recipient}...`, type: "info" });
      await delay(500);
      addLog({ text: "Transmitiendo al mempool...", type: "warn" });
      await delay(800);
      addLog({ text: "Minero proceso la transaccion. Sin ID requerido.", type: "process" });
      await delay(800);
      addLog({ text: "1 Confirmacion. Valor liquidado irreversiblemente.", type: "success" });
      setResults((prev) => ({ ...prev, bitcoin: "success" }));
    }

    setProcessing(false);

    if (!completedRef.current) {
      const newResults = {
        ...results,
        [type]: type === "fiat" ? "blocked" : "success",
      };
      if (newResults.cash && newResults.fiat && newResults.bitcoin) {
        completedRef.current = true;
        if (onComplete) onComplete();
      }
    }
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/50 bg-card/50",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border/50 px-5 py-3">
        <Terminal className="h-4 w-4 text-primary" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Simulador de Transacciones
        </span>
      </div>

      <div className="flex flex-col gap-4 p-5 sm:flex-row">
        {/* Buttons */}
        <div className="flex flex-col gap-3 sm:w-1/2">
          <p className="text-xs text-muted-foreground mb-1">
            Intenta enviar una donacion a un destinatario controvertido:
          </p>

          {/* Cash */}
          <Button type="button"
            onClick={() => simulate("cash")}
            disabled={processing}
            className="group relative flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 text-left transition-colors hover:bg-secondary/50 disabled:opacity-50"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success/10">
              <Banknote className="h-4 w-4 text-success" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Efectivo Fisico</p>
              <p className="text-[10px] text-muted-foreground">P2P, Privado, Sin permisos</p>
            </div>
            {results.cash && (
              <ShieldCheck className="absolute right-3 h-4 w-4 text-success" />
            )}
          </Button>

          {/* Fiat */}
          <Button type="button"
            onClick={() => simulate("fiat")}
            disabled={processing}
            className="group relative flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 text-left transition-colors hover:bg-secondary/50 disabled:opacity-50"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <CreditCard className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Sistema Fiat / Credito</p>
              <p className="text-[10px] text-muted-foreground">Intermediado, KYC, Censurable</p>
            </div>
            {results.fiat === "blocked" && (
              <ShieldX className="absolute right-3 h-4 w-4 text-destructive" />
            )}
          </Button>

          {/* Bitcoin */}
          <Button type="button"
            onClick={() => simulate("bitcoin")}
            disabled={processing}
            className="group relative flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 text-left transition-colors hover:bg-secondary/50 disabled:opacity-50"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/10">
              <Bitcoin className="h-4 w-4 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Bitcoin</p>
              <p className="text-[10px] text-muted-foreground">Activo digital al portador, resistente a censura</p>
            </div>
            {results.bitcoin === "success" && (
              <ShieldCheck className="absolute right-3 h-4 w-4 text-success" />
            )}
          </Button>
        </div>

        {/* Console */}
        <div
          ref={consoleRef}
          className="h-64 overflow-y-auto rounded-lg border border-border/50 bg-background p-3 font-mono text-[11px] leading-relaxed sm:w-1/2"
        >
          {logs.map((log, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={cn(
                log.type === "info" && "text-muted-foreground",
                log.type === "process" && "text-primary",
                log.type === "success" && "text-success font-semibold",
                log.type === "error" && "text-destructive font-semibold",
                log.type === "warn" && "text-amber-500"
              )}
            >
              &gt; {log.text}
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
