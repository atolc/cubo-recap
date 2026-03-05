"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useI18n } from "@/lib/i18n";
import ProgressCheckpoint from "@/components/recap-kit/ProgressCheckpoint";
import RecapSummary from "@/components/recap-kit/RecapSummary";
import TableOfContents, { type TOCItem } from "@/components/recap-kit/TableOfContents";
import SectionCard, { type SectionStatus } from "@/components/recap-kit/SectionCard";
import { cn } from "@/lib/utils";

export interface RecapSection {
  id: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  hasInteractive?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  /** Short label for progress bar (optional) */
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
  /** Optional icon for header (default: BookOpen) */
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
    const firstIncompleteIdx = sections.findIndex((s) => !completedSections.includes(s.id));
    const thisIdx = sections.findIndex((s) => s.id === sectionId);
    if (firstIncompleteIdx >= 0 && thisIdx === firstIncompleteIdx) return "in_progress";
    return "not_started";
  };

  const progressSections = sections.map((s) => ({ id: s.id, label: s.progressLabel ?? s.title }));

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3 w-3" />
          {t("recap.back")}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            {HeaderIcon ? <HeaderIcon className="h-4 w-4 text-primary" /> : <BookOpen className="h-4 w-4 text-primary" />}
            <span className="text-xs font-medium text-muted-foreground">
              {date} · {lecture}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {badges.map((b) => (
              <Badge key={b} variant="outline" className="text-xs">
                {b}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Progress */}
      <ProgressCheckpoint
        sections={progressSections}
        completedSections={completedSections}
        progressLabel={progressLabel ?? t("progress.label")}
      />

      <Separator className="opacity-50" />

      {/* Summary */}
      <div>
        <h2 className="mb-3 text-base font-semibold tracking-tight text-foreground">
          {t("recap.summary.title")}
        </h2>
        <RecapSummary content={summary} />
      </div>

      {/* Table of Contents */}
      <div>
        <TableOfContents
          title={t("recap.toc.title")}
          items={tocItems}
        />
      </div>

      <Separator className="opacity-50" />

      {/* Cards Grid */}
      <div>
        <h2 className="mb-6 text-base font-semibold tracking-tight text-foreground">
          {t("recap.sections")}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </div>
    </div>
  );
}
