"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RecapSummaryProps {
  content: React.ReactNode;
  className?: string;
}

export default function RecapSummary({ content, className }: RecapSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "rounded-xl border border-primary/20 bg-primary/5 px-6 py-5",
        "text-sm leading-relaxed text-muted-foreground",
        className
      )}
    >
      <div className="space-y-3">{content}</div>
    </motion.div>
  );
}
