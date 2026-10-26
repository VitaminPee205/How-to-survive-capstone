"use client";

import { useMemo } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  Flag,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import type { RoadmapNodeData } from "@/content/roadmap-data";
import { cn } from "@/lib/utils";

interface RoadmapCanvasProps {
  nodes: RoadmapNodeData[];
  selectedNodeId: string | null;
  onSelectNode: (node: RoadmapNodeData) => void;
  nodeStatuses: Record<string, "completed" | "in-progress" | "pending">;
  searchQuery: string;
}

export function RoadmapCanvas({
  nodes,
  selectedNodeId,
  onSelectNode,
  nodeStatuses,
  searchQuery,
}: RoadmapCanvasProps) {
  // Group nodes by level to build the road path
  const levels = useMemo(() => {
    const map = new Map<number, RoadmapNodeData[]>();
    for (const node of nodes) {
      const list = map.get(node.level) ?? [];
      list.push(node);
      map.set(node.level, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a - b);
  }, [nodes]);

  return (
    <div className="relative mx-auto w-full max-w-4xl px-2 py-6">
      {/* Central Road Spine (Visual SVG Line running down the center) */}
      <div
        className="pointer-events-none absolute top-12 bottom-12 left-1/2 -ml-0.5 hidden w-1 md:block"
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-full bg-linear-to-b from-blue-500 via-amber-500 via-emerald-500 to-purple-500 opacity-25" />
      </div>

      <div className="space-y-12 md:space-y-16">
        {levels.map(([lvl, lvlNodes]) => {
          const mainNode = lvlNodes.find((n) => n.position === "main");
          const leftNode = lvlNodes.find((n) => n.position === "branch-left");
          const rightNode = lvlNodes.find((n) => n.position === "branch-right");

          // Identify stage boundary transitions for banners
          const isStartOfSem1 = lvl === 1;
          const isStartOfProposalTrack = lvl === 4;
          const isStartOfSem2 = lvl === 8;
          const isStartOfFestival = lvl === 13;

          return (
            <div key={lvl} className="relative">
              {/* Semester 1 Title Track Section Divider */}
              {isStartOfSem1 && (
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
                    <GraduationCap className="size-4" />
                    1ST SEMESTER (CAPSTONE 1) · PART 1: TITLE DEFENSE
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold sm:text-2xl">
                    Forming the Project &amp; Title Defense (Defense 1)
                  </h3>
                  <p className="text-muted-foreground mx-auto mt-1 max-w-md text-xs">
                    Problem discovery, bilateral client MOA, and your first formal defense
                    gate.
                  </p>
                </div>
              )}

              {/* Semester 1 Proposal Track Section Divider */}
              {isStartOfProposalTrack && (
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
                    <Flag className="size-3.5" />
                    1ST SEMESTER (CAPSTONE 1) · PART 2: PROPOSAL DEFENSE
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold sm:text-2xl">
                    Requirements, Architecture &amp; Proposal Defense (Defense 2)
                  </h3>
                  <p className="text-muted-foreground mx-auto mt-1 max-w-md text-xs">
                    Complete SRS, SDD, and SPMP baselines defended to earn clearance for
                    Capstone 2 build.
                  </p>
                </div>
              )}

              {/* Semester 2 Build & Final Defense Section Divider */}
              {isStartOfSem2 && (
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <Award className="size-4" />
                    2ND SEMESTER (CAPSTONE 2) · BUILD, VERIFICATION &amp; FINAL DEFENSE
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold sm:text-2xl">
                    Implementation, STD Testing &amp; Final Defense (Defense 3)
                  </h3>
                  <p className="text-muted-foreground mx-auto mt-1 max-w-md text-xs">
                    Working software, verified test documentation (STD), UAT sign-off, and
                    the final oral defense.
                  </p>
                </div>
              )}

              {/* Post-Defense Research Festival Section Divider */}
              {isStartOfFestival && (
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300">
                    <Trophy className="size-4 text-amber-500" />
                    POST-DEFENSE CULMINATION · RESEARCH FESTIVAL &amp; TURNOVER
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-bold sm:text-2xl">
                    The Research Festival, Expo &amp; Institutional Turnover
                  </h3>
                  <p className="text-muted-foreground mx-auto mt-1 max-w-md text-xs">
                    Reconciled hardbound manuscripts, research posters, live booth demos,
                    and capstone awards.
                  </p>
                </div>
              )}

              {/* Level Connector Checkpoint for Main Spine */}
              {mainNode && (
                <div className="pointer-events-none absolute -top-4 left-1/2 hidden -translate-x-1/2 items-center justify-center md:flex">
                  <div
                    className={cn(
                      "bg-background size-4 rounded-full border-2 transition-colors",
                      nodeStatuses[mainNode.id] === "completed"
                        ? "border-emerald-500 bg-emerald-500"
                        : nodeStatuses[mainNode.id] === "in-progress"
                          ? "animate-pulse border-blue-500 bg-blue-500"
                          : "border-border",
                    )}
                  />
                </div>
              )}

              {/* Node Layout: Single Main Center Node, or Left/Right Branches */}
              {mainNode && !leftNode && !rightNode ? (
                // Full width center node
                <div className="flex justify-center">
                  <RoadmapNodeCard
                    node={mainNode}
                    status={nodeStatuses[mainNode.id] ?? "pending"}
                    isSelected={selectedNodeId === mainNode.id}
                    onSelect={() => onSelectNode(mainNode)}
                    searchQuery={searchQuery}
                    className="w-full max-w-lg"
                  />
                </div>
              ) : (
                // Multi-branch level (Left, Right, and optional Center)
                <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-8">
                  {leftNode ? (
                    <div className="flex justify-center md:justify-end">
                      <RoadmapNodeCard
                        node={leftNode}
                        status={nodeStatuses[leftNode.id] ?? "pending"}
                        isSelected={selectedNodeId === leftNode.id}
                        onSelect={() => onSelectNode(leftNode)}
                        searchQuery={searchQuery}
                        className="w-full max-w-md"
                      />
                    </div>
                  ) : (
                    <div className="hidden md:block" />
                  )}

                  {rightNode ? (
                    <div className="flex justify-center md:justify-start">
                      <RoadmapNodeCard
                        node={rightNode}
                        status={nodeStatuses[rightNode.id] ?? "pending"}
                        isSelected={selectedNodeId === rightNode.id}
                        onSelect={() => onSelectNode(rightNode)}
                        searchQuery={searchQuery}
                        className="w-full max-w-md"
                      />
                    </div>
                  ) : (
                    <div className="hidden md:block" />
                  )}

                  {/* If there is also a main node at this level */}
                  {mainNode && (
                    <div className="mt-3 flex justify-center md:col-span-2">
                      <RoadmapNodeCard
                        node={mainNode}
                        status={nodeStatuses[mainNode.id] ?? "pending"}
                        isSelected={selectedNodeId === mainNode.id}
                        onSelect={() => onSelectNode(mainNode)}
                        searchQuery={searchQuery}
                        className="w-full max-w-lg"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface NodeCardProps {
  node: RoadmapNodeData;
  status: "completed" | "in-progress" | "pending";
  isSelected: boolean;
  onSelect: () => void;
  searchQuery: string;
  className?: string;
}

function RoadmapNodeCard({
  node,
  status,
  isSelected,
  onSelect,
  searchQuery,
  className,
}: NodeCardProps) {
  const isMatch =
    Boolean(searchQuery) &&
    (node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group bg-card relative flex flex-col rounded-2xl border p-4 text-left shadow-xs transition-all duration-200 sm:p-5",
        "cursor-pointer hover:-translate-y-0.5 hover:shadow-md",
        isSelected
          ? "ring-primary border-primary shadow-md ring-2"
          : "border-border hover:border-primary/40",
        isMatch && "border-amber-500 ring-2 ring-amber-500",
        node.isDefense && "border-amber-500/40 bg-amber-500/5 hover:border-amber-500",
        node.isFestival &&
          "to-card border-purple-500/50 bg-linear-to-br from-purple-500/10 via-amber-500/5 ring-1 ring-purple-500/20 hover:border-purple-500",
        status === "completed" && "border-emerald-500/30 bg-emerald-500/5",
        className,
      )}
    >
      {/* Header bar: Status + Semester/Stage + Defense/Festival Flag */}
      <div className="flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Status Indicator Icon */}
          <span
            className={cn(
              "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
              status === "completed"
                ? "border-emerald-500 bg-emerald-500 text-white"
                : status === "in-progress"
                  ? "animate-pulse border-blue-500 bg-blue-500 text-white"
                  : "border-muted-foreground/40 bg-muted/40 text-muted-foreground",
            )}
          >
            {status === "completed" && <CheckCircle2 className="size-3.5 stroke-[3]" />}
            {status === "in-progress" && <Clock className="size-3" />}
          </span>

          <span className="text-muted-foreground font-mono text-[10px] tracking-wider uppercase">
            {node.semester === 1
              ? "1st Sem"
              : node.semester === 2
                ? "2nd Sem"
                : "Post-Defense"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {node.isFestival ? (
            <Badge
              variant="outline"
              className="gap-1 border-amber-500/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300"
            >
              <Trophy className="size-3 text-amber-500" />
              Research Festival
            </Badge>
          ) : node.isDefense ? (
            <Badge
              variant="outline"
              className="gap-1 border-amber-500/30 bg-amber-500/10 px-1.5 py-0 font-mono text-[10px] font-semibold text-amber-600 dark:text-amber-400"
            >
              <Flag className="size-2.5" />
              Defense {node.defenseNumber}
            </Badge>
          ) : null}

          <Badge variant="secondary" className="gap-1 px-1.5 py-0 font-mono text-[10px]">
            <RoleIcon role={node.role} className="size-2.5" />
            {node.track.toUpperCase()}
          </Badge>
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="mt-2.5">
        <h3 className="text-foreground group-hover:text-primary font-serif text-base font-semibold tracking-tight transition-colors sm:text-lg">
          {node.title}
        </h3>
        <p className="text-primary mt-0.5 line-clamp-1 text-xs font-medium">
          {node.subtitle}
        </p>
      </div>

      {/* Description Snippet */}
      <p className="text-muted-foreground mt-2 line-clamp-2 text-xs leading-relaxed">
        {node.description}
      </p>

      {/* Bottom Meta & Checklist Status */}
      <div className="border-border/60 text-muted-foreground mt-3.5 flex w-full items-center justify-between border-t pt-2.5 text-[11px]">
        <span className="flex items-center gap-1">
          <Sparkles className="text-primary size-3" />
          <span>{node.checklist.length} defense checklist items</span>
        </span>

        <span className="text-primary inline-flex items-center gap-1 font-medium group-hover:underline">
          Explore
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </button>
  );
}
