"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import {
  Badge,
  Button,
  PageHeader,
  Reveal,
  SectionHeading,
  Separator,
  Stagger,
} from "ues-ui";
import { useI18n } from "@/lib/i18n";
import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import RecapSummary from "@/components/recap-kit/RecapSummary";
import TableOfContents, { type TOCItem } from "@/components/recap-kit/TableOfContents";
import SectionCard, { type SectionStatus } from "@/components/recap-kit/SectionCard";

export interface RecapSection {
  id: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  hasInteractive?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  progressLabel?: string;
}

interface RecapLandingProps {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  lecture: string;
  badges: string[];
  summary: React.ReactNode;
  sections: RecapSection[];
  completedSections: string[];
  progressLabel?: string;
  headerIcon?: React.ComponentType<{ className?: string }>;
}

export default function RecapLanding({
  slug,
  title,
  subtitle,
  date,
  lecture,
  badges,
  summary,
  sections,
  completedSections,
  progressLabel,
  headerIcon: HeaderIcon,
}: RecapLandingProps) {
  const { t } = useI18n();

  const tocItems: TOCItem[] = sections.map((s) => ({
    id: s.id,
    title: s.title,
    href: `/recaps/${slug}/${s.slug}`,
    completed: completedSections.includes(s.id),
  }));

  const getSectionStatus = (sectionId: string): SectionStatus => {
    if (completedSections.includes(sectionId)) return "completed";
    const firstIncompleteIdx = sections.findIndex(
      (s) => !completedSections.includes(s.id)
    );
    const thisIdx = sections.findIndex((s) => s.id === sectionId);
    if (firstIncompleteIdx >= 0 && thisIdx === firstIncompleteIdx)
      return "in_progress";
    return "not_started";
  };

  const progressSections = sections.map((s) => ({
    id: s.id,
    label: s.progressLabel ?? s.title,
  }));

  const Icon = HeaderIcon ?? BookOpen;

  return (
    <div className="space-y-12">
      <Button variant="link" size="sm" asChild className="h-auto p-0 text-xs">
        <Link href="/">
          <ArrowLeft className="h-3 w-3" />
          {t("recap.back")}
        </Link>
      </Button>

      <Reveal variant="up">
        <PageHeader
          eyebrow={
            <span className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 text-primary" />
              {date} · {lecture}
            </span>
          }
          title={title}
          description={subtitle}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {badges.map((b) => (
            <Badge key={b} variant="outline">
              {b}
            </Badge>
          ))}
        </div>
      </Reveal>

      <ProgressCheckpoint
        sections={progressSections}
        completedSections={completedSections}
        progressLabel={progressLabel ?? t("progress.label")}
      />

      <Separator />

      <div>
        <SectionHeading title={t("recap.summary.title")} className="mb-3" />
        <RecapSummary content={summary} />
      </div>

      <TableOfContents title={t("recap.toc.title")} items={tocItems} />

      <Separator />

      <div>
        <SectionHeading title={t("recap.sections")} className="mb-6" />
        <Stagger
          variant="up"
          step={0.05}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sections.map((section, index) => (
            <SectionCard
              key={section.id}
              number={index + 1}
              title={section.title}
              description={section.description}
              tags={section.tags}
              icon={section.icon}
              status={getSectionStatus(section.id)}
              hasInteractive={section.hasInteractive}
              href={`/recaps/${slug}/${section.slug}`}
            />
          ))}
        </Stagger>
      </div>
    </div>
  );
}