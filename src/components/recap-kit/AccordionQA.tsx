"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "ues-ui";
import { cn } from "@/lib/utils";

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
    <Accordion
      type="single"
      collapsible
      className={cn("space-y-2", className)}
    >
      {items.map((item, i) => (
        <AccordionItem
          key={i}
          value={`item-${i}`}
          className="rounded-xl border border-border bg-card px-1"
        >
          <AccordionTrigger className="px-4 py-3 text-sm font-medium hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-xs leading-relaxed text-muted-foreground">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}