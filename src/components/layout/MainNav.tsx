"use client";

import Link from "next/link";
import { Box } from "lucide-react";
import { motion } from "framer-motion";

export default function MainNav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
        >
          <Box className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold tracking-tight">
            Cubo Recap
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/"
            className="rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Timeline
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
