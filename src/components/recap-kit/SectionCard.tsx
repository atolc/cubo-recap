"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Gamepad2, CheckCircle2, Circle, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type SectionStatus = "completed" | "in_progress" | "not_started";

interface SectionCardProps {
  number: number;
  title: string;
  description: string;
  tags: string[];
  icon?: React.ComponentType<{ className?: string }>;
  status?: SectionStatus;
  hasInteractive?: boolean;
  href: string;
  className?: string;
}

export default function SectionCard({
  number,
  title,
  description,
  tags,
  icon: Icon,
  status = "not_started",
  hasInteractive = false,
  href,
  className,
}: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(className)}
    >
      <Link href={href}>
        <div
          className={cn(
            "group rounded-xl border bg-card/50 p-5 transition-all duration-300",
            "hover:border-primary/30 hover:bg-card/80",
            status === "completed" && "border-primary/20 bg-primary/5"
          )}
        >
          {/* Header: number, icon, status */}
          <div className="mb-3 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
                  status === "completed"
                    ? "bg-primary/20 text-primary"
                    : "bg-secondary text-foreground"
                )}
              >
                {number}
              </div>
              {Icon && (
                <Icon className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {hasInteractive && (
                <Badge
                  variant="outline"
                  className="text-[9px] px-1.5 py-0 border-primary/30"
                >
                  <Gamepad2 className="mr-1 h-3 w-3" />
                </Badge>
              )}
              {status === "completed" && (
                <CheckCircle2 className="h-4 w-4 text-success" />
              )}
              {status === "in_progress" && (
                <Minus className="h-4 w-4 text-primary" />
              )}
              {status === "not_started" && (
                <Circle className="h-4 w-4 text-muted-foreground/40" />
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="mb-2 text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="mb-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {description}
          </p>

          {/* Tags + Arrow */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 3).map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-[10px] font-normal px-2 py-0 border-border/50"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all group-hover:text-primary group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
