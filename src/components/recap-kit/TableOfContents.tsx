"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TOCItem {
  id: string;
  title: string;
  href: string;
  completed?: boolean;
}

interface TableOfContentsProps {
  title?: string;
  items: TOCItem[];
  className?: string;
}

export default function TableOfContents({
  title,
  items,
  className,
}: TableOfContentsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className={cn("space-y-4", className)}
    >
      {title && (
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {title}
        </h2>
      )}
      <nav className="space-y-1">
        {items.map((item, index) => (
          <Link
            key={item.id}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg border border-border/50 bg-card/50 px-4 py-3 transition-all",
              "hover:border-primary/30 hover:bg-card/80",
              item.completed && "border-primary/20 bg-primary/5"
            )}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary text-xs font-bold text-foreground">
              {index + 1}
            </span>
            <span className="flex-1 text-sm font-medium text-foreground">
              {item.title}
            </span>
            {item.completed ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            ) : (
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
          </Link>
        ))}
      </nav>
    </motion.div>
  );
}
