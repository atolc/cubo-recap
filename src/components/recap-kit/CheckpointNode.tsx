"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle } from "lucide-react";

interface CheckpointNodeProps {
  label: string;
  completed?: boolean;
  active?: boolean;
  className?: string;
}

export default function CheckpointNode({
  label,
  completed = false,
  active = false,
  className,
}: CheckpointNodeProps) {
  return (
    <motion.div
      className={cn(
        "flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors",
        completed && "border-success/30 bg-success/5",
        active && !completed && "border-primary/30 bg-primary/5",
        !completed && !active && "border-border/50 bg-card/30",
        className
      )}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {completed ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <CheckCircle2 className="h-5 w-5 text-success" />
        </motion.div>
      ) : (
        <Circle
          className={cn(
            "h-5 w-5",
            active ? "text-primary" : "text-muted-foreground/40"
          )}
        />
      )}
      <span
        className={cn(
          "text-sm font-medium",
          completed && "text-success",
          active && !completed && "text-primary",
          !completed && !active && "text-muted-foreground"
        )}
      >
        {label}
      </span>
    </motion.div>
  );
}
