"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { ProjectCard, StatusBadge, Stagger } from "ues-ui";
import { isRecapCompleted, getRecapProgress } from "@/lib/gamification";
import { useI18n } from "@/lib/i18n";
import { withBasePath } from "@/lib/utils";

export interface MasterclassEntry {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  image: string;
  imageAlt: string;
}

interface TimelineProps {
  entries: MasterclassEntry[];
}

type EntryStatus = "completed" | "in_progress" | "not_started";

export default function Timeline({ entries }: TimelineProps) {
  const { t } = useI18n();
  const [statusMap, setStatusMap] = useState<Record<string, EntryStatus>>({});

  useEffect(() => {
    const map: Record<string, EntryStatus> = {};
    entries.forEach((e) => {
      if (isRecapCompleted(e.slug)) {
        map[e.slug] = "completed";
      } else {
        const progress = getRecapProgress(e.slug);
        map[e.slug] =
          progress && progress.completedSections.length > 0
            ? "in_progress"
            : "not_started";
      }
    });
    setStatusMap(map);
  }, [entries]);

  function statusBadge(status: EntryStatus) {
    switch (status) {
      case "completed":
        return (
          <StatusBadge
            label={t("timeline.completed")}
            tone="success"
            size="sm"
          />
        );
      case "in_progress":
        return (
          <StatusBadge
            label={t("timeline.in_progress")}
            tone="info"
            size="sm"
          />
        );
      case "not_started":
        return (
          <StatusBadge
            label={t("timeline.not_started")}
            tone="default"
            size="sm"
          />
        );
      default: {
        const _exhaustive: never = status;
        return _exhaustive;
      }
    }
  }

  return (
    <Stagger
      variant="left"
      step={0.06}
      className="mx-auto flex max-w-3xl flex-col gap-6"
    >
      {entries.map((entry, index) => {
        const status = statusMap[entry.slug] ?? "not_started";
        const num = String(entries.length - index).padStart(2, "0");

        return (
          <ProjectCard
            key={entry.slug}
            href={withBasePath(`/recaps/${entry.slug}`)}
            num={num}
            title={entry.title}
            description={entry.description}
            tags={entry.tags}
            visualClassName="h-auto aspect-video"
            visual={
              <>
                <Image
                  src={withBasePath(entry.image)}
                  alt={entry.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover transition-transform duration-500 group-hover/project:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35"
                />
                <div className="absolute inset-0 z-10 flex flex-col justify-between p-3">
                  <span className="inline-flex items-center gap-2 self-start rounded-md bg-slate-950/65 px-2.5 py-1.5 text-xs text-white backdrop-blur-sm">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {entry.date}
                  </span>
                  <div className="self-end">{statusBadge(status)}</div>
                </div>
              </>
            }
            cta="Explorar"
          />
        );
      })}
    </Stagger>
  );
}
