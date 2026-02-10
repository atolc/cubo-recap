"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Circle,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { isRecapCompleted, getRecapProgress } from "@/lib/gamification";
import { useI18n } from "@/lib/i18n";

export interface MasterclassEntry {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
}

interface TimelineProps {
  entries: MasterclassEntry[];
}

export default function Timeline({ entries }: TimelineProps) {
  const { t } = useI18n();
  const [statusMap, setStatusMap] = useState<Record<string, "completed" | "in_progress" | "not_started">>({});

  useEffect(() => {
    const map: Record<string, "completed" | "in_progress" | "not_started"> = {};
    entries.forEach((e) => {
      if (isRecapCompleted(e.slug)) {
        map[e.slug] = "completed";
      } else {
        const progress = getRecapProgress(e.slug);
        map[e.slug] = progress && progress.completedSections.length > 0 ? "in_progress" : "not_started";
      }
    });
    setStatusMap(map);
  }, [entries]);

  return (
    <div className="relative mx-auto max-w-3xl">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

      <div className="space-y-0">
        {entries.map((entry, index) => {
          const status = statusMap[entry.slug] ?? "not_started";
          const completed = status === "completed";

          return (
            <motion.div
              key={entry.slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative flex gap-6 pb-12 last:pb-0"
            >
              {/* Node */}
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center">
                {completed ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground/50" />
                )}
              </div>

              {/* Content card */}
              <Link
                href={`/recaps/${entry.slug}`}
                className="flex-1 -mt-1"
              >
                <div className="rounded-xl border border-border/50 bg-card/50 p-5 transition-all duration-300 hover:border-primary/30 hover:bg-card/80">
                  {/* Date */}
                  <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>{entry.date}</span>
                    {status === "completed" && (
                      <Badge
                        variant="secondary"
                        className="ml-auto bg-success/10 text-success text-[10px] px-2 py-0"
                      >
                        {t("timeline.completed")}
                      </Badge>
                    )}
                    {status === "in_progress" && (
                      <Badge
                        variant="secondary"
                        className="ml-auto bg-primary/10 text-primary text-[10px] px-2 py-0"
                      >
                        {t("timeline.in_progress")}
                      </Badge>
                    )}
                    {status === "not_started" && (
                      <Badge
                        variant="secondary"
                        className="ml-auto text-[10px] px-2 py-0"
                      >
                        {t("timeline.not_started")}
                      </Badge>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="mb-1.5 text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {entry.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>

                  {/* Tags + Arrow */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[10px] font-normal px-2 py-0 border-border/50"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground/50 transition-all group-hover:text-primary group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
