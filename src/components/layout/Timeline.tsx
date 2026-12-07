"use client";

import { useEffect, useState } from "react";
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
            kind={entry.date}
            title={entry.title}
            description={entry.description}
            tags={entry.tags}
            icon={<Calendar className="h-4 w-4" />}
            visual={
              <div className="flex h-full items-end justify-end p-3">
                {statusBadge(status)}
              </div>
            }
            cta="Explorar"
          />
        );
      })}
    </Stagger>
  );
}