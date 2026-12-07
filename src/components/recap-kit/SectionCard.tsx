"use client";

import { Gamepad2 } from "lucide-react";
import { Badge, ProjectCard, StatusBadge } from "ues-ui";
import { cn, withBasePath } from "@/lib/utils";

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

function statusNode(status: SectionStatus) {
  switch (status) {
    case "completed":
      return <StatusBadge label="Completado" tone="success" size="sm" />;
    case "in_progress":
      return <StatusBadge label="En curso" tone="info" size="sm" />;
    case "not_started":
      return <StatusBadge label="Pendiente" tone="default" size="sm" />;
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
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
    <ProjectCard
      href={withBasePath(href)}
      num={String(number).padStart(2, "0")}
      title={title}
      description={description}
      tags={tags.slice(0, 3)}
      icon={Icon ? <Icon className="h-5 w-5" /> : undefined}
      kind={hasInteractive ? "Interactivo" : undefined}
      className={cn(className)}
      visual={
        <div className="flex h-full flex-col items-end justify-between p-3">
          {hasInteractive && (
            <Badge variant="outline" size="sm">
              <Gamepad2 className="h-3 w-3" />
            </Badge>
          )}
          {statusNode(status)}
        </div>
      }
    />
  );
}