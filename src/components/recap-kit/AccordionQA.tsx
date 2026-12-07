"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "ues-ui";
import { cn } from "@/lib/utils";
import JsonLd from "@/components/seo/JsonLd";

interface QAItem {
  question: string;
  answer: string;
}

interface AccordionQAProps {
  items: QAItem[];
  className?: string;
}

export default function AccordionQA({ items, className }: AccordionQAProps) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <Accordion
        type="single"
        collapsible
        className={cn("space-y-2", className)}
      >
        {items.map((item, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-xl border border-border bg-card px-1 [&>[role=region][data-state=closed]]:hidden"
          >
            <AccordionTrigger className="px-4 py-3 text-sm font-medium hover:no-underline">
              {item.question}
            </AccordionTrigger>
            {/* forceMount keeps the answers in the static HTML for crawlers */}
            <AccordionContent forceMount className="px-4 pb-4 text-xs leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}