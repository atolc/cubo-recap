"use client";

import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Bitcoin, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import ScrollyTeller from "@/components/recap-kit/ScrollyTeller";
import FlashCard from "@/components/recap-kit/FlashCard";
import MiniQuiz from "@/components/recap-kit/MiniQuiz";
import ConceptMap from "@/components/recap-kit/ConceptMap";
import CheckpointNode from "@/components/recap-kit/CheckpointNode";
import CrusoeSimulator from "@/components/recap-kit/CrusoeSimulator";
import DebasementSlider from "@/components/recap-kit/DebasementSlider";
import TransactionSimulator from "@/components/recap-kit/TransactionSimulator";
import MetalComparison from "@/components/recap-kit/MetalComparison";
import BookShelf from "@/components/recap-kit/BookShelf";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  markSectionComplete,
  markRecapComplete,
  getRecapProgress,
  resetProgress,
} from "@/lib/gamification";

const SLUG = "1-why-bitcoin";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "store-of-value", label: "Reserva" },
  { id: "crusoe", label: "Crusoe" },
  { id: "scarcity", label: "Escasez" },
  { id: "quiz-1", label: "Quiz 1" },
  { id: "medium-of-exchange", label: "Intercambio" },
  { id: "debasement", label: "Degradacion" },
  { id: "quiz-2", label: "Quiz 2" },
  { id: "unit-of-account", label: "Cuenta" },
  { id: "system-of-control", label: "Control" },
  { id: "transaction-sim", label: "Simulador" },
  { id: "synthesis", label: "Sintesis" },
  { id: "resources", label: "Recursos" },
];

const BOOKS = [
  { title: "The Bitcoin Standard", author: "Saifedean Ammous", color: "#92400e" },
  { title: "The Fiat Standard", author: "Saifedean Ammous", color: "#1e3a5f" },
  { title: "Principles of Economics", author: "Saifedean Ammous", color: "#4a1942" },
  { title: "Broken Money", author: "Lyn Alden", color: "#1a1a2e" },
  { title: "Cypherpunks", author: "Julian Assange", color: "#0d1b2a" },
  { title: "Check Your Financial Privilege", author: "Alex Gladstein", color: "#2d3436" },
  { title: "The Genesis Book", author: "Aaron van Wirdum", color: "#1b2631" },
  { title: "Why Bitcoin?", author: "Tomer Strolight", color: "#78350f" },
  { title: "The Ethics of Money Production", author: "J. G. Hulsmann", color: "#3c1642" },
];

export default function WhyBitcoinPage() {
  const { t } = useI18n();
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = getRecapProgress(SLUG);
    if (saved && saved.completedSections.length > 0) {
      setCompleted(saved.completedSections);
    }
  }, []);

  const handleReset = () => {
    resetProgress();
    setCompleted([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionVisible = useCallback(
    (sectionId: string) => {
      setCompleted((prev) => {
        if (prev.includes(sectionId)) return prev;
        markSectionComplete(SLUG, sectionId);
        return [...prev, sectionId];
      });
    },
    []
  );

  const handleQuiz1Correct = () => handleSectionVisible("quiz-1");
  const handleQuiz2Correct = () => handleSectionVisible("quiz-2");

  const handleTransactionComplete = () => {
    handleSectionVisible("transaction-sim");
  };

  const handleCrusoeComplete = () => {
    handleSectionVisible("crusoe");
  };

  const handleFinalSection = () => {
    handleSectionVisible("resources");
    markRecapComplete(SLUG);
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          {t("recap.back")}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">
              05 Febrero 2025 · Plan B Program — Lecture 1
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Foundations of Bitcoin:{" "}
            <span className="text-amber-500">Why Bitcoin?</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            De las conchas al codigo soberano. Un viaje por la evolucion (y devolucion) del dinero,
            basado en el curriculum del Plan B Network.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="outline" className="text-xs">Bitcoin</Badge>
            <Badge variant="outline" className="text-xs">Dinero</Badge>
            <Badge variant="outline" className="text-xs">Economia Austriaca</Badge>
            <Badge variant="outline" className="text-xs">Cypherpunks</Badge>
          </div>
        </motion.div>
      </div>

      {/* Progress */}
      <ProgressCheckpoint sections={SECTIONS} completedSections={completed} progressLabel={t("progress.label")} />

      <Separator className="opacity-50" />

      {/* ==================== SCROLLY CONTENT ==================== */}
      <ScrollyTeller
        onSectionVisible={handleSectionVisible}
        sections={[
          /* ───────── INTRO ───────── */
          {
            id: "intro",
            content: (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  Las Cuatro Funciones del Dinero
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Desde Aristoteles, la tradicion define tres funciones principales del dinero.
                  Andreas Antonopoulos propone una cuarta, moderna. Esta clase recorre la historia
                  siguiendo estas funciones:
                </p>

                <ConceptMap
                  nodes={[
                    { id: "money", label: "Dinero", x: 300, y: 50, description: "Tecnologia social que facilita la cooperacion humana" },
                    { id: "sov", label: "Reserva de Valor", x: 120, y: 160, description: "Capacidad de preservar poder adquisitivo en el tiempo" },
                    { id: "moe", label: "Medio de Intercambio", x: 300, y: 220, description: "Bien aceptado universalmente para intercambio" },
                    { id: "uoa", label: "Unidad de Cuenta", x: 480, y: 160, description: "Patron comun para medir precios" },
                    { id: "soc", label: "Sistema de Control", x: 300, y: 340, description: "Funcion moderna: el dinero digital como herramienta de vigilancia (Antonopoulos)" },
                  ]}
                  edges={[
                    { from: "money", to: "sov", label: "1" },
                    { from: "money", to: "moe", label: "2" },
                    { from: "money", to: "uoa", label: "3" },
                    { from: "money", to: "soc", label: "4" },
                  ]}
                  height={400}
                />

                <CheckpointNode label="Seccion: Introduccion" completed={completed.includes("intro")} />
              </div>
            ),
          },

          /* ───────── PART 1: STORE OF VALUE ───────── */
          {
            id: "store-of-value",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-bold">
                    1
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    Reserva de Valor: La Economia de Crusoe
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Antes de que exista el dinero, solo hay tiempo y energia. Robinson Crusoe
                  pesca 10 peces al dia y come 10. Sin ahorros, la vida es fragil. Pero si
                  baja su <strong className="text-foreground">preferencia temporal</strong>{" "}
                  (sacrifica el presente por el futuro), puede acumular surplus y construir
                  tecnologia.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FlashCard
                    front="Que es la Preferencia Temporal?"
                    back="Es la preferencia por la gratificacion presente sobre la futura. Alta preferencia temporal = consumir ahora (la cigarra). Baja preferencia temporal = ahorrar e invertir (la hormiga)."
                    frontLabel="Concepto Clave"
                    backLabel="Definicion"
                  />
                  <FlashCard
                    front="Que es un Juego de Suma Positiva?"
                    back="Un intercambio voluntario donde ambas partes quedan mejor. El ahorro convierte recursos desperdiciados en reservas utiles — creando mas valor total de los mismos recursos."
                    frontLabel="Concepto Clave"
                    backLabel="Definicion"
                  />
                </div>

                <CheckpointNode label="Seccion: Reserva de Valor" completed={completed.includes("store-of-value")} />
              </div>
            ),
          },

          /* ───────── CRUSOE SIMULATOR ───────── */
          {
            id: "crusoe",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Simulador: La Isla de Crusoe
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Experimenta la economia de Crusoe. Elige entre consumir todo (alta preferencia temporal)
                  o ahorrar surplus (baja preferencia temporal). Acumula suficientes peces para invertir
                  en tecnologia y aumentar tu produccion.
                </p>

                <CrusoeSimulator onComplete={handleCrusoeComplete} />

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">Leccion clave:</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    El ahorro permite la innovacion. La innovacion requiere sacrificar consumo presente.
                    El emprendedor es quien arriesga recursos ahorrados en ideas que pueden fallar.
                    La civilizacion avanza cuando bajamos nuestra preferencia temporal.
                  </p>
                </div>

                <CheckpointNode label="Seccion: Simulador Crusoe" completed={completed.includes("crusoe")} />
              </div>
            ),
          },

          /* ───────── SCARCITY ───────── */
          {
            id: "scarcity",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Coleccionables y el Concepto de Escasez
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Las sociedades especializaron el almacenamiento de valor en{" "}
                  <strong className="text-foreground">coleccionables</strong>: objetos
                  duraderos, no consumibles, escasos, fungibles y divisibles. La clave
                  no es &quot;pocas cosas existen&quot; sino la{" "}
                  <strong className="text-foreground">inelasticidad de la oferta ante la demanda</strong>.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FlashCard
                    front="Paradoja Agua-Diamante"
                    back="El agua es esencial pero barata; los diamantes son no esenciales pero caros. La diferencia es escasez: la oferta de diamantes no puede aumentar facilmente ante mayor demanda."
                    frontLabel="Paradoja"
                    backLabel="Explicacion"
                  />
                  <FlashCard
                    front="Stock-to-Flow Ratio"
                    back="Stock existente dividido por produccion anual nueva. Un ratio alto (como el del oro, ~60) significa que la oferta es inelastica. Duplicar la demanda no puede duplicar el stock."
                    frontLabel="Metrica"
                    backLabel="Definicion"
                  />
                </div>

                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
                  <p className="text-xs font-semibold text-amber-500">Efecto Cantillon</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Si una economia usa conchas como dinero y alguien tiene tecnologia superior para
                    producirlas, puede inundar la economia, extraer bienes reales y enriquecerse.
                    La riqueza se transfiere de los bordes de la economia (los mas lejanos al dinero nuevo)
                    al centro (el productor). Es como tener una impresora secreta de dolares.
                  </p>
                </div>

                <CheckpointNode label="Seccion: Escasez" completed={completed.includes("scarcity")} />
              </div>
            ),
          },

          /* ───────── QUIZ 1 ───────── */
          {
            id: "quiz-1",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Checkpoint: Reserva de Valor
                </h3>

                <MiniQuiz
                  question="Segun la escuela austriaca, que permite fundamentalmente la innovacion y el progreso tecnologico?"
                  options={[
                    { label: "El consumo inmediato de todos los recursos", value: "a" },
                    { label: "La impresion de mas dinero por el gobierno", value: "b" },
                    { label: "El ahorro — sacrificar consumo presente para invertir en el futuro", value: "c" },
                    { label: "La deuda y el credito bancario", value: "d" },
                  ]}
                  correctValue="c"
                  explanation="El ahorro (baja preferencia temporal) libera recursos para invertir en herramientas e innovacion. Sin ahorro no hay capital, sin capital no hay progreso. Esta es una idea central de la Economia Austriaca (Menger, Mises, Hayek, Ammous)."
                  onCorrect={handleQuiz1Correct}
                />

                <CheckpointNode label="Seccion: Quiz 1" completed={completed.includes("quiz-1")} />
              </div>
            ),
          },

          /* ───────── PART 2: MEDIUM OF EXCHANGE ───────── */
          {
            id: "medium-of-exchange",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                    2
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    Medio de Intercambio: De Coleccionables a Monedas
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  El trueque falla porque requiere una &quot;doble coincidencia de deseos&quot;.
                  El dinero resuelve esto. La historia convergio en tres metales:
                  oro, plata y cobre. Cada uno con ventajas y desventajas.
                </p>

                <MetalComparison />

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">El Trilema de los Metales Preciosos:</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">Oro</strong>: alta portabilidad pero mala divisibilidad. {" "}
                    <strong className="text-foreground">Cobre</strong>: altamente divisible pero pesado. {" "}
                    <strong className="text-foreground">Plata</strong>: el compromiso historico, por eso fue la moneda mas circulada.
                  </p>
                </div>

                <CheckpointNode label="Seccion: Medio de Intercambio" completed={completed.includes("medium-of-exchange")} />
              </div>
            ),
          },

          /* ───────── DEBASEMENT ───────── */
          {
            id: "debasement",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  La Trampa de la Degradacion: Inflacion y sus Efectos
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Cuando los gobiernos monopolizan la acunacion, enfrentan la tentacion del{" "}
                  <strong className="text-foreground">senoreaje</strong>: mantener el valor nominal
                  pero reducir el contenido de metal precioso. El Denario romano paso de 98% plata
                  a menos del 5% en 200 anos.
                </p>

                <DebasementSlider />

                <div className="grid gap-4 sm:grid-cols-2">
                  <FlashCard
                    front="Que es Shrinkflation?"
                    back="Reducir la cantidad de producto manteniendo el mismo precio. Un paquete de galletas que pasa de 200g a 180g sin cambiar el precio."
                    frontLabel="Inflacion Oculta"
                    backLabel="Definicion"
                  />
                  <FlashCard
                    front="Que es Skimpflation?"
                    back="Reducir la calidad de los ingredientes o materiales manteniendo el precio y la cantidad. Usar aceite de palma en lugar de mantequilla, por ejemplo."
                    frontLabel="Inflacion Oculta"
                    backLabel="Definicion"
                  />
                </div>

                <CheckpointNode label="Seccion: Degradacion" completed={completed.includes("debasement")} />
              </div>
            ),
          },

          /* ───────── QUIZ 2 ───────── */
          {
            id: "quiz-2",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Checkpoint: Medio de Intercambio
                </h3>

                <MiniQuiz
                  question="El Efecto Cantillon describe como..."
                  options={[
                    { label: "El oro siempre sube de precio con el tiempo", value: "a" },
                    { label: "Los mas cercanos a la creacion de dinero nuevo se benefician a expensas de los mas lejanos", value: "b" },
                    { label: "La plata es mejor moneda que el oro", value: "c" },
                    { label: "Bitcoin elimina toda forma de inflacion", value: "d" },
                  ]}
                  correctValue="b"
                  explanation="Richard Cantillon observo que el dinero nuevo no se distribuye uniformemente. Los primeros en recibirlo (bancos, gobierno) compran a precios viejos. Cuando llega al resto, los precios ya subieron. Es una transferencia silenciosa de riqueza de la periferia al centro."
                  onCorrect={handleQuiz2Correct}
                />

                <CheckpointNode label="Seccion: Quiz 2" completed={completed.includes("quiz-2")} />
              </div>
            ),
          },

          /* ───────── PART 3: UNIT OF ACCOUNT ───────── */
          {
            id: "unit-of-account",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20 text-accent text-sm font-bold">
                    3
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    Unidad de Cuenta: De Billetes a Reserva Fraccionaria
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Los <strong className="text-foreground">instrumentos al portador</strong> (billetes)
                  resolvieron el trilema de los metales. Un papel puede representar una fraccion diminuta
                  de oro (divisibilidad) o una cantidad enorme (portabilidad). Pero crearon un nuevo
                  problema: la <strong className="text-foreground">banca de reserva fraccionaria</strong>.
                </p>

                <ConceptMap
                  nodes={[
                    { id: "gold", label: "Oro en Boveda", x: 300, y: 50, description: "Metal precioso almacenado como respaldo" },
                    { id: "notes", label: "Billetes", x: 150, y: 160, description: "Instrumentos al portador que representan oro" },
                    { id: "fraction", label: "Reserva Fraccionaria", x: 450, y: 160, description: "El banco solo guarda una fraccion del oro depositado" },
                    { id: "bankrun", label: "Corrida Bancaria", x: 150, y: 290, description: "Todos los depositantes exigen su oro al mismo tiempo" },
                    { id: "bailout", label: "Rescate Estatal", x: 450, y: 290, description: "El estado usa impuestos para salvar bancos — riesgo moral" },
                    { id: "fiat", label: "Dinero Fiat", x: 300, y: 380, description: "Dinero por decreto, sin respaldo en metal. Nixon 1971." },
                  ]}
                  edges={[
                    { from: "gold", to: "notes", label: "respalda" },
                    { from: "gold", to: "fraction", label: "solo parcial" },
                    { from: "fraction", to: "bankrun", label: "causa" },
                    { from: "bankrun", to: "bailout", label: "requiere" },
                    { from: "bailout", to: "fiat", label: "evoluciona a" },
                    { from: "notes", to: "fiat", label: "se desvincula" },
                  ]}
                  height={440}
                />

                <div className="space-y-3">
                  <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                    <p className="text-xs font-semibold text-foreground">Trayectoria de Centralizacion:</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      Banca libre → Banca estatal → Banco central nacional (la Fed) → Moneda de reserva global (Bretton Woods) → Dinero fiat (Nixon Shock, 1971). Cada paso concentra mas poder monetario.
                    </p>
                  </div>
                </div>

                <CheckpointNode label="Seccion: Unidad de Cuenta" completed={completed.includes("unit-of-account")} />
              </div>
            ),
          },

          /* ───────── PART 4: SYSTEM OF CONTROL ───────── */
          {
            id: "system-of-control",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive text-sm font-bold">
                    4
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight">
                    Sistema de Control: El Panoptico Digital
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  Con computadoras y telecomunicaciones, el dinero se convirtio en{" "}
                  <strong className="text-foreground">informacion atada a identidad</strong> en bases
                  de datos centralizadas. Extremadamente conveniente, pero con problemas graves:
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                    <p className="text-xs font-semibold text-destructive">Exclusion Financiera</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      Los costos de KYC/AML excluyen a los pobres del mundo del sistema financiero.
                    </p>
                  </div>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                    <p className="text-xs font-semibold text-destructive">Censura y Control</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      Las transacciones pueden bloquearse por politica o comportamiento. Imposible con efectivo.
                    </p>
                  </div>
                  <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                    <p className="text-xs font-semibold text-destructive">Perdida de Privacidad</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      Tu vida financiera es vigilada y puede ser apagada en cualquier momento.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                  <p className="text-xs font-semibold text-primary">Los Cypherpunks</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Un movimiento de criptografos y activistas (Julian Assange, Nick Szabo, etc.)
                    que vieron la criptografia como herramienta para privacidad, libertad y resistencia
                    al control. Su meta: crear <strong className="text-foreground">efectivo digital</strong> — un
                    instrumento al portador para la era de la informacion.
                  </p>
                </div>

                <CheckpointNode label="Seccion: Sistema de Control" completed={completed.includes("system-of-control")} />
              </div>
            ),
          },

          /* ───────── TRANSACTION SIMULATOR ───────── */
          {
            id: "transaction-sim",
            content: (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  Simulador: Censura vs Resistencia
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Prueba los tres sistemas de pago. Intenta enviar una donacion a un destinatario
                  que ha sido sancionado por el sistema financiero tradicional.
                </p>

                <TransactionSimulator onComplete={handleTransactionComplete} />

                <CheckpointNode label="Seccion: Simulador de Transacciones" completed={completed.includes("transaction-sim")} />
              </div>
            ),
          },

          /* ───────── SYNTHESIS ───────── */
          {
            id: "synthesis",
            content: (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Bitcoin className="h-6 w-6 text-amber-500" />
                  <h2 className="text-xl font-semibold tracking-tight">
                    Sintesis: La Virtualizacion del Dinero
                  </h2>
                </div>

                <div className="space-y-3">
                  {[
                    { era: "Conchas", desc: "Objetos puramente fisicos.", opacity: "opacity-40" },
                    { era: "Monedas", desc: "Objetos fisicos + informacion (valor estampado). Requiere algo de confianza.", opacity: "opacity-55" },
                    { era: "Billetes", desc: "Informacion en un substrato fisico al portador. Confianza en el emisor.", opacity: "opacity-70" },
                    { era: "Credito Digital", desc: "Informacion pura en la nube, atada a identidad. Confianza en sistemas centralizados.", opacity: "opacity-85" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.era}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3"
                    >
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                        {i + 1}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.era}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
                  <p className="text-sm font-semibold text-amber-500">La Mision de Bitcoin</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    <strong className="text-foreground">De-virtualizar</strong> el dinero. Crear un sistema
                    con la conveniencia del credito digital pero la soberania, escasez y privacidad
                    de los activos fisicos al portador (como conchas u oro), sin necesitar un tercero
                    de confianza (casa de moneda o banco).
                  </p>
                  <p className="mt-3 text-xs italic text-amber-500/80">
                    Spoiler: Si, es posible. — Giacomo Zucco
                  </p>
                </div>

                <CheckpointNode label="Seccion: Sintesis" completed={completed.includes("synthesis")} />
              </div>
            ),
          },

          /* ───────── RESOURCES ───────── */
          {
            id: "resources",
            content: (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold tracking-tight">
                  Lectura Recomendada
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Los libros y textos mencionados durante la clase. Click para explorar.
                </p>

                <BookShelf books={BOOKS} />

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">Textos Online (Nakamoto Institute):</p>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• &quot;The Crypto Anarchist Manifesto&quot; — Timothy C. May</li>
                    <li>• &quot;A Cypherpunk&apos;s Manifesto&quot; — Eric Hughes</li>
                    <li>• &quot;Shelling Out&quot; — Nick Szabo</li>
                  </ul>
                </div>

                <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
                  <p className="text-xs font-semibold text-foreground">Cursos Plan B Academy:</p>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>• Bitcoin Journey (Bitcoin 101)</li>
                    <li>• Hyperinflation Case Studies</li>
                    <li>• Austrian School of Economics Fundamentals</li>
                    <li>• History of Coinage</li>
                  </ul>
                </div>

                <CheckpointNode
                  label={t("recap.completed")}
                  completed={completed.includes("resources")}
                  active
                />

                {!completed.includes("resources") && (
                  <button
                    onClick={handleFinalSection}
                    className="w-full rounded-lg bg-primary py-3 text-xs font-semibold text-primary-foreground transition-all hover:opacity-90"
                  >
                    {t("recap.complete")}
                  </button>
                )}
              </div>
            ),
          },
        ]}
      />

      {/* Footer */}
      <Separator className="opacity-50" />
      <div className="flex items-center justify-between pb-8">
        <Link
          href="/"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          ← {t("recap.back")}
        </Link>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
        >
          <RotateCcw className="h-3 w-3" />
          {t("recap.reset")}
        </button>
      </div>
    </div>
  );
}
