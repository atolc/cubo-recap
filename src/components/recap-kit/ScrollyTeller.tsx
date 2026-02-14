"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollySection {
  id: string;
  content: React.ReactNode;
}

interface ScrollyTellerProps {
  sections: ScrollySection[];
  onSectionVisible?: (sectionId: string) => void;
  className?: string;
}

export default function ScrollyTeller({
  sections,
  onSectionVisible,
  className,
}: ScrollyTellerProps) {
  return (
    <div className={cn("space-y-24", className)}>
      {sections.map((section) => (
        <ScrollyBlock
          key={section.id}
          section={section}
          onVisible={onSectionVisible}
        />
      ))}
    </div>
  );
}

function ScrollyBlock({
  section,
  onVisible,
}: {
  section: ScrollySection;
  onVisible?: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  useEffect(() => {
    if (isInView && onVisible) {
      onVisible(section.id);
    }
  }, [isInView, onVisible, section.id]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {section.content}
    </motion.div>
  );
}
