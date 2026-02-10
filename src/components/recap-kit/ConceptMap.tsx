"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ConceptNode {
  id: string;
  label: string;
  description?: string;
  x: number;
  y: number;
}

interface ConceptEdge {
  from: string;
  to: string;
  label?: string;
}

interface ConceptMapProps {
  nodes: ConceptNode[];
  edges: ConceptEdge[];
  width?: number;
  height?: number;
  className?: string;
}

export default function ConceptMap({
  nodes,
  edges,
  width = 600,
  height = 400,
  className,
}: ConceptMapProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const activeEdges = edges.filter(
    (e) => e.from === activeNode || e.to === activeNode
  );
  const connectedNodeIds = new Set(
    activeEdges.flatMap((e) => [e.from, e.to])
  );

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/50 bg-card/30",
        className
      )}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ minHeight: 250 }}
      >
        {/* Edges */}
        {edges.map((edge, i) => {
          const fromNode = nodes.find((n) => n.id === edge.from);
          const toNode = nodes.find((n) => n.id === edge.to);
          if (!fromNode || !toNode) return null;

          const isActive =
            activeNode !== null &&
            (edge.from === activeNode || edge.to === activeNode);

          return (
            <g key={`edge-${i}`}>
              <motion.line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={isActive ? "oklch(0.7 0.18 250)" : "oklch(1 0 0 / 10%)"}
                strokeWidth={isActive ? 2 : 1}
                animate={{
                  stroke: isActive
                    ? "oklch(0.7 0.18 250)"
                    : "oklch(1 0 0 / 10%)",
                  strokeWidth: isActive ? 2 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
              {edge.label && (
                <text
                  x={(fromNode.x + toNode.x) / 2}
                  y={(fromNode.y + toNode.y) / 2 - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground/50 text-[9px]"
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const isActive = activeNode === node.id;
          const isConnected = connectedNodeIds.has(node.id);
          const dimmed = activeNode !== null && !isActive && !isConnected;

          return (
            <g
              key={node.id}
              onMouseEnter={() => setActiveNode(node.id)}
              onMouseLeave={() => setActiveNode(null)}
              className="cursor-pointer"
            >
              <motion.rect
                x={node.x - 50}
                y={node.y - 18}
                width={100}
                height={36}
                rx={8}
                fill={
                  isActive
                    ? "oklch(0.7 0.18 250 / 20%)"
                    : "oklch(0.17 0.01 260)"
                }
                stroke={
                  isActive
                    ? "oklch(0.7 0.18 250 / 60%)"
                    : "oklch(1 0 0 / 8%)"
                }
                strokeWidth={1}
                animate={{
                  opacity: dimmed ? 0.3 : 1,
                  scale: isActive ? 1.05 : 1,
                }}
                transition={{ duration: 0.2 }}
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                className={cn(
                  "text-[11px] font-medium pointer-events-none",
                  isActive ? "fill-primary" : "fill-foreground"
                )}
                style={{ opacity: dimmed ? 0.3 : 1 }}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {activeNode && (() => {
        const node = nodes.find((n) => n.id === activeNode);
        if (!node?.description) return null;
        return (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 left-3 right-3 rounded-lg border border-border/50 bg-popover/95 px-4 py-2.5 backdrop-blur-sm"
          >
            <p className="text-xs font-medium text-primary">{node.label}</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
              {node.description}
            </p>
          </motion.div>
        );
      })()}
    </div>
  );
}
