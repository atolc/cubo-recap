"use client";

import { motion } from "framer-motion";
import { Box, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        {/* Icon */}
        <motion.div
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/50 bg-card/50"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          <Box className="h-8 w-8 text-primary" />
        </motion.div>

        {/* Headline */}
        <h1 className="mx-auto max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Domina lo aprendido.{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            No memorices, interactua.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Recapitulaciones interactivas de cada masterclass. Quizzes, flashcards
          y playgrounds de codigo para consolidar tu conocimiento.
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-4 w-4 text-muted-foreground/40" />
      </motion.div>
    </section>
  );
}
