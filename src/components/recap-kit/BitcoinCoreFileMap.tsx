"use client";

import { Button } from "ues-ui";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FileEntry {
  path: string;
  label: string;
  description?: string;
  isImportant?: boolean;
  children?: FileEntry[];
}

interface BitcoinCoreFileMapProps {
  entries: FileEntry[];
  className?: string;
}

function FileRow({
  entry,
  depth,
  onSelect,
  selected,
}: {
  entry: FileEntry;
  depth: number;
  onSelect: (entry: FileEntry) => void;
  selected: FileEntry | null;
}) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = entry.children && entry.children.length > 0;
  const isSelected = selected?.path === entry.path;

  return (
    <div className="select-none">
      <div
        className={cn(
          "flex items-center gap-1.5 py-1.5 px-2 rounded-md cursor-pointer transition-colors",
          "hover:bg-secondary/50",
          isSelected && "bg-orange-500/10 text-orange-600 dark:text-orange-400"
        )}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => hasChildren && setExpanded(!expanded)}
          className="shrink-0 w-4 h-4 flex items-center justify-center"
        >
          {hasChildren ? (
            <motion.div
              animate={{ rotate: expanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
            </motion.div>
          ) : (
            <span className="w-4" />
          )}
        </Button>
        {hasChildren ? (
          expanded ? (
            <FolderOpen className="h-3.5 w-3.5 text-amber-500 shrink-0" />
          ) : (
            <Folder className="h-3.5 w-3.5 text-amber-500/70 shrink-0" />
          )
        ) : (
          <File className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        )}
        <Button
          type="button"
          variant="ghost"
          onClick={() => onSelect(entry)}
          className="h-auto flex-1 justify-start px-1 py-0 text-left min-w-0"
        >
          <span
            className={cn(
              "text-xs font-mono truncate block",
              entry.isImportant && "font-semibold text-orange-600 dark:text-orange-400"
            )}
          >
            {entry.label}
          </span>
        </Button>
      </div>
      <AnimatePresence initial={false}>
        {hasChildren && expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {entry.children!.map((child) => (
              <FileRow
                key={child.path}
                entry={child}
                depth={depth + 1}
                onSelect={onSelect}
                selected={selected}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BitcoinCoreFileMap({
  entries,
  className,
}: BitcoinCoreFileMapProps) {
  const [selected, setSelected] = useState<FileEntry | null>(null);

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/30 overflow-hidden",
        className
      )}
    >
      <div className="border-b border-border/50 px-4 py-3 bg-secondary/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Estructura de Bitcoin Core (simplificada)
        </p>
      </div>
      <div className="flex">
        <div className="flex-1 min-w-0 py-2 max-h-[320px] overflow-y-auto">
          {entries.map((entry) => (
            <FileRow
              key={entry.path}
              entry={entry}
              depth={0}
              onSelect={setSelected}
              selected={selected}
            />
          ))}
        </div>
        {selected?.description && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            className="border-l border-border/50 w-48 shrink-0 p-4 bg-secondary/20"
          >
            <p className="text-[10px] font-semibold text-orange-600 dark:text-orange-400 mb-1">
              {selected.label}
            </p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {selected.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
