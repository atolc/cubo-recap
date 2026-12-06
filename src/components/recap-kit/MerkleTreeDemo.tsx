"use client";

import { Button } from "ues-ui";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Hash, FileText, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MerkleTreeDemoProps {
  labels: {
    title: string;
    documents: string;
    hashOf: string;
    merkleRoot: string;
    rootExplanation: string;
    proofTitle: string;
    proofExplanation: string;
    chainTitle: string;
    chainExplanation: string;
    tapDoc: string;
  };
  className?: string;
}

function simpleHash(input: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, "0").toUpperCase();
}

const DOCS = ["A", "B", "C", "D"];

export default function MerkleTreeDemo({
  labels,
  className,
}: MerkleTreeDemoProps) {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  const hashes = useMemo(() => {
    const leafHashes = DOCS.map((d) => simpleHash(`Doc-${d}`));
    const ab = simpleHash(leafHashes[0] + leafHashes[1]);
    const cd = simpleHash(leafHashes[2] + leafHashes[3]);
    const root = simpleHash(ab + cd);
    return { leaves: leafHashes, ab, cd, root };
  }, []);

  const proofPath = useMemo(() => {
    if (!selectedDoc) return [];
    const idx = DOCS.indexOf(selectedDoc);
    if (idx === 0) return [hashes.leaves[1], hashes.cd, hashes.root];
    if (idx === 1) return [hashes.leaves[0], hashes.cd, hashes.root];
    if (idx === 2) return [hashes.leaves[3], hashes.ab, hashes.root];
    return [hashes.leaves[2], hashes.ab, hashes.root];
  }, [selectedDoc, hashes]);

  const isInProof = (hash: string) =>
    selectedDoc !== null && proofPath.includes(hash);
  const isSelected = (doc: string) => selectedDoc === doc;

  return (
    <div
      className={cn(
        "rounded-xl border border-border/50 bg-card/30 p-5 space-y-5",
        className
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {labels.title}
      </p>

      {/* Documents row */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          {labels.tapDoc}
        </p>
        <div className="flex gap-2">
          {DOCS.map((doc, i) => (
            <Button type="button"
              key={doc}
              onClick={() =>
                setSelectedDoc(selectedDoc === doc ? null : doc)
              }
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg border px-4 py-2.5 transition-all",
                isSelected(doc)
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "border-border/50 bg-secondary/30 text-muted-foreground hover:border-border"
              )}
            >
              <FileText className="h-4 w-4" />
              <span className="text-xs font-semibold">Doc {doc}</span>
              <span className="font-mono text-[9px] opacity-60">
                {hashes.leaves[i].slice(0, 6)}…
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Tree visualization */}
      <div className="space-y-3">
        {/* Leaf hashes */}
        <div className="flex gap-2 justify-center">
          {DOCS.map((doc, i) => (
            <HashNode
              key={`leaf-${doc}`}
              label={`H(${doc})`}
              hash={hashes.leaves[i]}
              highlighted={isSelected(doc)}
              inProof={isInProof(hashes.leaves[i])}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <ArrowDown className="h-3 w-3 text-muted-foreground/40" />
        </div>

        {/* Intermediate hashes */}
        <div className="flex gap-6 justify-center">
          <HashNode
            label="H(AB)"
            hash={hashes.ab}
            highlighted={false}
            inProof={isInProof(hashes.ab)}
            color="text-cyan-500"
          />
          <HashNode
            label="H(CD)"
            hash={hashes.cd}
            highlighted={false}
            inProof={isInProof(hashes.cd)}
            color="text-cyan-500"
          />
        </div>

        <div className="flex justify-center">
          <ArrowDown className="h-3 w-3 text-muted-foreground/40" />
        </div>

        {/* Root */}
        <div className="flex justify-center">
          <div
            className={cn(
              "flex flex-col items-center gap-1 rounded-xl border-2 px-6 py-3 transition-all",
              selectedDoc
                ? "border-amber-500/50 bg-amber-500/10"
                : "border-amber-500/20 bg-amber-500/5"
            )}
          >
            <div className="flex items-center gap-1.5">
              <Hash className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-bold text-amber-500">
                {labels.merkleRoot}
              </span>
            </div>
            <span className="font-mono text-[10px] text-amber-500/80">
              {hashes.root}
            </span>
          </div>
        </div>
      </div>

      {/* Root explanation */}
      <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.rootExplanation}
        </p>
      </div>

      {/* Proof path */}
      {selectedDoc && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 space-y-2"
        >
          <p className="text-xs font-semibold text-primary">
            {labels.proofTitle} Doc {selectedDoc}
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {labels.proofExplanation}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {proofPath.map((h, i) => (
              <span
                key={i}
                className="rounded-md border border-primary/20 bg-primary/5 px-2 py-1 font-mono text-[9px] text-primary"
              >
                {h.slice(0, 8)}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Hash chain explanation */}
      <div className="rounded-lg border border-border/50 bg-secondary/30 px-4 py-3">
        <p className="text-xs font-semibold text-foreground mb-1">
          {labels.chainTitle}
        </p>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {labels.chainExplanation}
        </p>
      </div>
    </div>
  );
}

function HashNode({
  label,
  hash,
  highlighted,
  inProof,
  color = "text-primary",
}: {
  label: string;
  hash: string;
  highlighted: boolean;
  inProof: boolean;
  color?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-0.5 rounded-lg border px-2.5 py-1.5 transition-all",
        highlighted
          ? "border-primary/50 bg-primary/10"
          : inProof
            ? "border-cyan-500/30 bg-cyan-500/5"
            : "border-border/50 bg-secondary/20"
      )}
    >
      <span
        className={cn(
          "text-[10px] font-semibold",
          highlighted ? "text-primary" : inProof ? "text-cyan-500" : color
        )}
      >
        {label}
      </span>
      <span className="font-mono text-[8px] text-muted-foreground/60">
        {hash.slice(0, 6)}
      </span>
    </div>
  );
}
