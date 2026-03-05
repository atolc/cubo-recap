"use client";

import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface SectionNavProps {
  recapTitle: string;
  recapSlug: string;
  prevSection?: { title: string; href: string } | null;
  nextSection?: { title: string; href: string } | null;
  className?: string;
}

export default function SectionNav({
  recapTitle,
  recapSlug,
  prevSection,
  nextSection,
  className,
}: SectionNavProps) {
  const { t } = useI18n();

  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <Link
        href={`/recaps/${recapSlug}`}
        className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t("recap.back_to_recap")}: {recapTitle}
      </Link>

      <div className="flex items-center gap-2">
        {prevSection ? (
          <Link href={prevSection.href}>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <ChevronLeft className="h-3.5 w-3.5" />
              {t("recap.prev_section")}
            </Button>
          </Link>
        ) : (
          <div />
        )}
        {nextSection ? (
          <Link href={nextSection.href}>
            <Button variant="default" size="sm" className="gap-1.5 text-xs">
              {t("recap.next_section")}
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
