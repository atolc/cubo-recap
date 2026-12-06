"use client";

import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "ues-ui";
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
      <Button variant="link" size="sm" asChild className="h-auto p-0 text-xs">
        <Link href={`/recaps/${recapSlug}`}>
          <ArrowLeft className="h-3.5 w-3.5" />
          {t("recap.back_to_recap")}: {recapTitle}
        </Link>
      </Button>

      <div className="flex items-center gap-2">
        {prevSection ? (
          <Button variant="outline" size="sm" asChild>
            <Link href={prevSection.href}>
              <ChevronLeft className="h-3.5 w-3.5" />
              {t("recap.prev_section")}
            </Link>
          </Button>
        ) : (
          <div />
        )}
        {nextSection ? (
          <Button size="sm" asChild>
            <Link href={nextSection.href}>
              {t("recap.next_section")}
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        ) : null}
      </div>
    </div>
  );
}