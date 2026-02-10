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
import { isRecapCompleted } from "@/lib/gamification";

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
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const map: Record<string, boolean> = {};
    entries.forEach((e) => {
      map[e.slug] = isRecapCompleted(e.slug);
    });
    setCompletedMap(map);
  }, [entries]);

  return (
    <div className="relative mx-auto max-w-2xl">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

      <div className="space-y-0">
        {entries.map((entry, index) => {
          const completed = completedMap[entry.slug] ?? false;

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
                    {completed && (
                      <Badge
                        variant="secondary"
                        className="ml-auto bg-success/10 text-success text-[10px] px-2 py-0"
                      >
                        Completado
                      </Badge>
                    )}
                    {!completed && (
                      <Badge
                        variant="secondary"
                        className="ml-auto text-[10px] px-2 py-0"
                      >
                        No iniciado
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
