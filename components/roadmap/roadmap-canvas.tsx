"use client";

import { useMemo, useState, type MouseEvent } from "react";
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  FileText,
  Flag,
  GraduationCap,
  Layers,
  MousePointerClick,
  Trophy,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import type {
  RoadmapChecklistItem,
  RoadmapNodeData,
  SemesterStage,
} from "@/content/roadmap-data";
import { cn } from "@/lib/utils";

export type NodeStatus = "completed" | "in-progress" | "pending";

interface RoadmapCanvasProps {
  nodes: RoadmapNodeData[];
  selectedNodeId: string | null;
  onSelectNode: (node: RoadmapNodeData) => void;
  nodeStatuses: Record<string, NodeStatus>;
  onCycleNodeStatus: (nodeId: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklist: (itemId: string, node?: RoadmapNodeData) => void;
  searchQuery: string;
  expandAllSubShapes: boolean;
  activeStageId: SemesterStage;
  nextRecommendedNodeId?: string;
}

const STAGE_ORDER: SemesterStage[] = [
  "sem1-title",
  "sem1-proposal",
  "sem2-build-final",
  "culmination-festival",
];

const STAGE_BANNERS: Record<
  SemesterStage,
  {
    id: string;
    stageId: SemesterStage;
    pill: string;
    title: string;
    subtitle: string;
    icon: typeof GraduationCap;
    topBorder: string;
  }
> = {
  "sem1-title": {
    id: "phase-plan",
    stageId: "sem1-title",
    pill: "Stage 1 · 1st Semester (Title Defense)",
    title: "Forming the Project & Title Defense (Defense 1)",
    subtitle:
      "Start here: find a real client problem, sign the MOA, and pass your first defense.",
    icon: GraduationCap,
    topBorder: "border-t-phase-plan",
  },
  "sem1-proposal": {
    id: "phase-build",
    stageId: "sem1-proposal",
    pill: "Stage 2 · 1st Semester (Proposal Defense)",
    title: "Requirements, Architecture & Proposal Defense (Defense 2)",
    subtitle:
      "Finish your SRS, Use Case Diagram, SDD, and SPMP to get approval to start building.",
    icon: Flag,
    topBorder: "border-t-phase-document",
  },
  "sem2-build-final": {
    id: "phase-document",
    stageId: "sem2-build-final",
    pill: "Stage 3 · 2nd Semester (Build & Final Defense)",
    title: "Implementation, STD Verification & Final Defense (Defense 3)",
    subtitle:
      "Build the working system, run your STD tests, match requirements, and pass your final oral defense.",
    icon: Award,
    topBorder: "border-t-phase-build",
  },
  "culmination-festival": {
    id: "phase-defend",
    stageId: "culmination-festival",
    pill: "Stage 4 · Post-Defense (Research Festival & Turnover)",
    title: "The Research Festival & Final Submission",
    subtitle:
      "Finish panel revisions, print your hardbound book, and present your poster and live demo.",
    icon: Trophy,
    topBorder: "border-t-coral",
  },
};

export function RoadmapCanvas({
  nodes,
  selectedNodeId,
  onSelectNode,
  nodeStatuses,
  onCycleNodeStatus,
  checkedItems,
  onToggleChecklist,
  searchQuery,
  expandAllSubShapes,
  nextRecommendedNodeId,
}: RoadmapCanvasProps) {
  // Track per-node manual expand/collapse overrides so users can expand/collapse any shape's sub-tasks
  const [manualExpandMap, setManualExpandMap] = useState<Record<string, boolean>>({});

  function isNodeSubShapesExpanded(node: RoadmapNodeData) {
    if (searchQuery.trim().length > 0) return true;
    if (node.id in manualExpandMap) return manualExpandMap[node.id];
    if (expandAllSubShapes) return true;
    // Progressive disclosure default: expand only the single current recommended or in-progress milestone
    return (
      node.id === nextRecommendedNodeId ||
      nodeStatuses[node.id] === "in-progress" ||
      selectedNodeId === node.id
    );
  }

  function toggleNodeSubShapes(node: RoadmapNodeData) {
    const current = isNodeSubShapesExpanded(node);
    setManualExpandMap((prev) => ({
      ...prev,
      [node.id]: !current,
    }));
  }

  // Group nodes by stage, then by level, so stage banners sit cleanly outside spine lines
  const stageGroups = useMemo(() => {
    return STAGE_ORDER.map((stageId) => {
      const map = new Map<number, RoadmapNodeData[]>();
      for (const node of nodes) {
        if (node.stage !== stageId) continue;
        const list = map.get(node.level) ?? [];
        list.push(node);
        map.set(node.level, list);
      }
      const levels = Array.from(map.entries()).sort(([a], [b]) => a - b);
      return {
        stageId,
        banner: STAGE_BANNERS[stageId],
        levels,
      };
    }).filter((group) => group.levels.length > 0);
  }, [nodes]);

  if (stageGroups.length === 0) {
    return (
      <div className="border-border bg-card/60 rounded-2xl border border-dashed p-12 text-center">
        <p className="font-serif text-lg font-semibold">No matching roadmap shapes</p>
        <p className="text-muted-foreground mt-1 text-sm">
          Try clearing the search box or switching the track/stage filter above.
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full">
      {/* ================= COMPACT LEGEND STRIP ================= */}
      <div className="text-muted-foreground mb-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
            <span className="size-3 rounded-xs border-2 border-amber-600/80 bg-amber-100 dark:border-amber-400 dark:bg-amber-950/70" />
            Core milestone
          </span>
          <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
            <span className="border-primary/80 bg-accent size-3 rounded-xs border-2" />
            Role branch
          </span>
          <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
            <span className="size-3 rotate-45 rounded-[2px] border-2 border-rose-600 bg-rose-500/15 dark:border-rose-400" />
            Defense gate
          </span>
          <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
            <span className="border-foreground/40 bg-card size-3 rounded-xs border border-dashed" />
            Task
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5">
          <MousePointerClick className="text-primary size-3.5" />
          Click any shape for guides &amp; PDFs · Click{" "}
          <strong className="text-foreground">tasks ▾</strong> to expand
        </span>
      </div>

      {/* ================= CONNECTED DIAGRAM CANVAS ================= */}
      <div className="border-border-strong bg-muted/45 relative overflow-hidden rounded-xl border-2 px-3 py-8 sm:px-6 sm:py-10">
        <div className="relative space-y-10 lg:space-y-12">
          {stageGroups.map(({ stageId, banner, levels }, stageIdx) => (
            <section key={stageId} id={banner.id} className="relative scroll-mt-28">
              {/* Transition Arrow from Previous Stage */}
              {stageIdx > 0 && (
                <div
                  className="pointer-events-none -mt-6 mb-4 flex justify-center"
                  aria-hidden="true"
                >
                  <svg
                    width="24"
                    height="36"
                    viewBox="0 0 24 36"
                    fill="none"
                    className="text-primary/70"
                  >
                    <line
                      x1="12"
                      y1="0"
                      x2="12"
                      y2="28"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M7 24L12 31L17 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              {/* Stage Divider Cardstock Sheet (heading leads without eyebrow) */}
              <div
                className={cn(
                  "border-border bg-card relative z-10 mx-auto mb-8 max-w-2xl border border-t-4 p-5 text-center",
                  banner.topBorder,
                )}
              >
                <h3 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                  {banner.title}
                </h3>
                <p className="text-muted-foreground mx-auto mt-1.5 max-w-lg text-sm leading-relaxed">
                  {banner.subtitle}
                </p>
                <div className="border-border text-muted-foreground mt-3 inline-flex items-center gap-1.5 border-t border-dashed pt-2.5 font-mono text-[11px] font-bold">
                  <banner.icon className="text-primary size-3.5 shrink-0" />
                  {banner.pill}
                </div>
              </div>

              {/* Stage Levels & Per-Segment Spine Connectors */}
              <div className="relative">
                {levels.map(([lvl, lvlNodes], levelIdx) => {
                  const mainNode = lvlNodes.find((n) => n.position === "main");
                  const leftNode = lvlNodes.find((n) => n.position === "branch-left");
                  const rightNode = lvlNodes.find((n) => n.position === "branch-right");

                  const isDualBranchOnly = !mainNode && (leftNode || rightNode);
                  const hasPrevLevel = levelIdx > 0;
                  const hasNextLevel = levelIdx < levels.length - 1;
                  const nextLevelNodes = hasNextLevel ? levels[levelIdx + 1][1] : [];
                  const nextIsDualBranchOnly =
                    hasNextLevel &&
                    !nextLevelNodes.some((n) => n.position === "main") &&
                    nextLevelNodes.some(
                      (n) =>
                        n.position === "branch-left" || n.position === "branch-right",
                    );

                  const leftDone = leftNode && nodeStatuses[leftNode.id] === "completed";
                  const rightDone =
                    rightNode && nodeStatuses[rightNode.id] === "completed";
                  const mainDone = mainNode && nodeStatuses[mainNode.id] === "completed";

                  return (
                    <div key={lvl} className="relative">
                      {/* CASE 1: Single Main Node on Central Spine with Left & Right Sub-Shapes */}
                      {mainNode && !leftNode && !rightNode ? (
                        <SingleSpineNodeRow
                          node={mainNode}
                          status={nodeStatuses[mainNode.id] ?? "pending"}
                          isSelected={selectedNodeId === mainNode.id}
                          onSelect={() => onSelectNode(mainNode)}
                          onCycleStatus={() => onCycleNodeStatus(mainNode.id)}
                          checkedItems={checkedItems}
                          onToggleChecklist={(itemId) =>
                            onToggleChecklist(itemId, mainNode)
                          }
                          searchQuery={searchQuery}
                          subShapesExpanded={isNodeSubShapesExpanded(mainNode)}
                          onToggleSubShapes={() => toggleNodeSubShapes(mainNode)}
                        />
                      ) : null}

                      {/* CASE 2: Left & Right Branch Shapes connected to Central Spine via SVG paths */}
                      {isDualBranchOnly ? (
                        <div className="relative">
                          {/* Upper Vertical Spine Stub entering Junction Dot (Desktop) */}
                          {hasPrevLevel && (
                            <div
                              className="bg-primary/50 pointer-events-none absolute top-0 left-1/2 hidden h-10 w-[3px] -translate-x-1/2 lg:block"
                              aria-hidden="true"
                            />
                          )}

                          {/* Lower Vertical Spine Stub continuing to Next Level (Desktop) */}
                          {hasNextLevel && (
                            <div
                              className="bg-primary/50 pointer-events-none absolute top-10 bottom-0 left-1/2 hidden w-[3px] -translate-x-1/2 lg:block"
                              aria-hidden="true"
                            />
                          )}

                          {/* Left Horizontal SVG Branch Arm (only when leftNode exists) */}
                          {leftNode ? (
                            <svg
                              className="pointer-events-none absolute top-10 right-1/2 hidden h-6 w-10 -translate-y-1/2 overflow-visible lg:block"
                              viewBox="0 0 40 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <line
                                x1="40"
                                y1="12"
                                x2="5"
                                y2="12"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeDasharray="5 4"
                                className={cn(
                                  leftDone ? "text-emerald-500" : "text-primary/60",
                                )}
                              />
                              <path
                                d="M10 7L4 12L10 17"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={cn(
                                  leftDone ? "text-emerald-500" : "text-primary/60",
                                )}
                              />
                            </svg>
                          ) : null}

                          {/* Right Horizontal SVG Branch Arm (only when rightNode exists) */}
                          {rightNode ? (
                            <svg
                              className="pointer-events-none absolute top-10 left-1/2 hidden h-6 w-10 -translate-y-1/2 overflow-visible lg:block"
                              viewBox="0 0 40 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <line
                                x1="0"
                                y1="12"
                                x2="35"
                                y2="12"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeDasharray="5 4"
                                className={cn(
                                  rightDone ? "text-emerald-500" : "text-primary/60",
                                )}
                              />
                              <path
                                d="M30 7L36 12L30 17"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={cn(
                                  rightDone ? "text-emerald-500" : "text-primary/60",
                                )}
                              />
                            </svg>
                          ) : null}

                          {/* Central Spine Junction Node (Desktop) */}
                          <div
                            className="pointer-events-none absolute top-10 left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex"
                            aria-hidden="true"
                          >
                            <span
                              className={cn(
                                "bg-background flex size-5 items-center justify-center rounded-full border-2 shadow-xs",
                                leftDone && rightDone
                                  ? "border-emerald-500 bg-emerald-500 text-white"
                                  : leftDone || rightDone
                                    ? "border-blue-500"
                                    : "border-primary",
                              )}
                            >
                              <span
                                className={cn(
                                  "size-2 rounded-full",
                                  leftDone && rightDone
                                    ? "bg-white"
                                    : leftDone || rightDone
                                      ? "bg-blue-500"
                                      : "bg-primary",
                                )}
                              />
                            </span>
                          </div>

                          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-20">
                            {/* Left Wing Branch Shape + Child Sub-Shapes */}
                            <div>
                              {leftNode ? (
                                <BranchNodeCluster
                                  node={leftNode}
                                  side="left"
                                  status={nodeStatuses[leftNode.id] ?? "pending"}
                                  isSelected={selectedNodeId === leftNode.id}
                                  onSelect={() => onSelectNode(leftNode)}
                                  onCycleStatus={() => onCycleNodeStatus(leftNode.id)}
                                  checkedItems={checkedItems}
                                  onToggleChecklist={(itemId) =>
                                    onToggleChecklist(itemId, leftNode)
                                  }
                                  searchQuery={searchQuery}
                                  subShapesExpanded={isNodeSubShapesExpanded(leftNode)}
                                  onToggleSubShapes={() => toggleNodeSubShapes(leftNode)}
                                />
                              ) : null}
                            </div>

                            {/* Right Wing Branch Shape + Child Sub-Shapes */}
                            <div>
                              {rightNode ? (
                                <BranchNodeCluster
                                  node={rightNode}
                                  side="right"
                                  status={nodeStatuses[rightNode.id] ?? "pending"}
                                  isSelected={selectedNodeId === rightNode.id}
                                  onSelect={() => onSelectNode(rightNode)}
                                  onCycleStatus={() => onCycleNodeStatus(rightNode.id)}
                                  checkedItems={checkedItems}
                                  onToggleChecklist={(itemId) =>
                                    onToggleChecklist(itemId, rightNode)
                                  }
                                  searchQuery={searchQuery}
                                  subShapesExpanded={isNodeSubShapesExpanded(rightNode)}
                                  onToggleSubShapes={() => toggleNodeSubShapes(rightNode)}
                                />
                              ) : null}
                            </div>
                          </div>
                        </div>
                      ) : null}

                      {/* CASE 3: Level has both Main Spine and Left/Right Branches */}
                      {mainNode && (leftNode || rightNode) ? (
                        <div className="space-y-6">
                          <SingleSpineNodeRow
                            node={mainNode}
                            status={
                              mainDone
                                ? "completed"
                                : (nodeStatuses[mainNode.id] ?? "pending")
                            }
                            isSelected={selectedNodeId === mainNode.id}
                            onSelect={() => onSelectNode(mainNode)}
                            onCycleStatus={() => onCycleNodeStatus(mainNode.id)}
                            checkedItems={checkedItems}
                            onToggleChecklist={(itemId) =>
                              onToggleChecklist(itemId, mainNode)
                            }
                            searchQuery={searchQuery}
                            subShapesExpanded={isNodeSubShapesExpanded(mainNode)}
                            onToggleSubShapes={() => toggleNodeSubShapes(mainNode)}
                          />
                          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-20">
                            {leftNode ? (
                              <BranchNodeCluster
                                node={leftNode}
                                side="left"
                                status={nodeStatuses[leftNode.id] ?? "pending"}
                                isSelected={selectedNodeId === leftNode.id}
                                onSelect={() => onSelectNode(leftNode)}
                                onCycleStatus={() => onCycleNodeStatus(leftNode.id)}
                                checkedItems={checkedItems}
                                onToggleChecklist={(itemId) =>
                                  onToggleChecklist(itemId, leftNode)
                                }
                                searchQuery={searchQuery}
                                subShapesExpanded={isNodeSubShapesExpanded(leftNode)}
                                onToggleSubShapes={() => toggleNodeSubShapes(leftNode)}
                              />
                            ) : (
                              <div className="hidden lg:block" />
                            )}
                            {rightNode ? (
                              <BranchNodeCluster
                                node={rightNode}
                                side="right"
                                status={nodeStatuses[rightNode.id] ?? "pending"}
                                isSelected={selectedNodeId === rightNode.id}
                                onSelect={() => onSelectNode(rightNode)}
                                onCycleStatus={() => onCycleNodeStatus(rightNode.id)}
                                checkedItems={checkedItems}
                                onToggleChecklist={(itemId) =>
                                  onToggleChecklist(itemId, rightNode)
                                }
                                searchQuery={searchQuery}
                                subShapesExpanded={isNodeSubShapesExpanded(rightNode)}
                                onToggleSubShapes={() => toggleNodeSubShapes(rightNode)}
                              />
                            ) : (
                              <div className="hidden lg:block" />
                            )}
                          </div>
                        </div>
                      ) : null}

                      {/* Vertical Spine Connector between Levels inside this Stage */}
                      {hasNextLevel && (
                        <div
                          className="pointer-events-none flex h-12 items-center justify-center"
                          aria-hidden="true"
                        >
                          {nextIsDualBranchOnly && (
                            <div className="bg-primary/50 hidden h-full w-[3px] lg:block" />
                          )}
                          <svg
                            width="24"
                            height="48"
                            viewBox="0 0 24 48"
                            fill="none"
                            className={cn(
                              "text-primary/60 h-12 w-6",
                              nextIsDualBranchOnly && "lg:hidden",
                            )}
                          >
                            <line
                              x1="12"
                              y1="0"
                              x2="12"
                              y2="41"
                              stroke="currentColor"
                              strokeWidth="2.5"
                            />
                            <path
                              d="M7 37L12 44L17 37"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * SINGLE SPINE NODE ROW (roadmap.sh Center Shape + Left Deliverables + Right Sub-Tasks)
 * ============================================================================ */

interface SpineRowProps {
  node: RoadmapNodeData;
  status: NodeStatus;
  isSelected: boolean;
  onSelect: () => void;
  onCycleStatus: () => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklist: (itemId: string) => void;
  searchQuery: string;
  subShapesExpanded: boolean;
  onToggleSubShapes: () => void;
}

function SingleSpineNodeRow({
  node,
  status,
  isSelected,
  onSelect,
  onCycleStatus,
  checkedItems,
  onToggleChecklist,
  searchQuery,
  subShapesExpanded,
  onToggleSubShapes,
}: SpineRowProps) {
  return (
    <div className="relative grid grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_23rem_1fr] lg:gap-0">
      {/* Left Wing: Clickable Deliverable / Artifact Sub-Shapes (when expanded) */}
      <div className="order-2 flex flex-col items-stretch gap-1.5 lg:order-1 lg:items-end">
        {subShapesExpanded ? (
          <div className="flex flex-wrap items-center gap-1.5 lg:flex-col lg:items-end">
            {node.deliverables.map((deliverable) => (
              <div key={deliverable} className="flex items-center gap-0">
                <button
                  type="button"
                  onClick={onSelect}
                  title={`Click to view ${deliverable} requirements & templates`}
                  className={cn(
                    "group/sub border-border bg-card hover:border-primary hover:bg-accent inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-dashed px-3 py-1.5 text-left text-xs font-medium shadow-2xs transition-all hover:-translate-y-0.5",
                    status === "completed" &&
                      "border-emerald-500/40 bg-linear-to-r from-emerald-500/10 to-emerald-500/5 text-emerald-800 dark:text-emerald-200",
                  )}
                >
                  <FileText className="text-primary size-3.5 shrink-0" />
                  <span className="line-clamp-1">{deliverable}</span>
                </button>
                {/* Horizontal dashed connector line flush into center shape (desktop) */}
                <span
                  aria-hidden="true"
                  className="border-primary/45 hidden w-6 shrink-0 border-t-2 border-dashed lg:inline-block"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {/* Center Spine: Primary roadmap.sh Topic / Defense Gate Shape */}
      <div className="order-1 flex justify-center lg:order-2">
        <RoadmapShapeBox
          node={node}
          variant={node.isFestival ? "festival" : node.isDefense ? "defense" : "spine"}
          status={status}
          isSelected={isSelected}
          onSelect={onSelect}
          onCycleStatus={onCycleStatus}
          checkedItems={checkedItems}
          searchQuery={searchQuery}
          subShapesExpanded={subShapesExpanded}
          onToggleSubShapes={onToggleSubShapes}
        />
      </div>

      {/* Right Wing: Clickable Checklist Sub-Topic Shapes (when expanded) */}
      <div className="order-3 flex flex-col items-stretch gap-1.5 lg:items-start">
        {subShapesExpanded
          ? node.checklist.map((item) => (
              <div key={item.id} className="flex items-center gap-0">
                {/* Horizontal dashed connector line flush from center shape (desktop) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden w-6 shrink-0 border-t-2 border-dashed lg:inline-block",
                    checkedItems[item.id] ? "border-emerald-500" : "border-primary/45",
                  )}
                />
                <SubTopicChecklistShape
                  item={item}
                  checked={Boolean(checkedItems[item.id])}
                  onToggle={() => onToggleChecklist(item.id)}
                  onInspect={onSelect}
                />
              </div>
            ))
          : null}
      </div>
    </div>
  );
}

/* ============================================================================
 * BRANCH NODE CLUSTER (Left or Right Branch Shape + Tree of Sub-Topic Shapes)
 * ============================================================================ */

interface BranchClusterProps {
  node: RoadmapNodeData;
  side: "left" | "right";
  status: NodeStatus;
  isSelected: boolean;
  onSelect: () => void;
  onCycleStatus: () => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklist: (itemId: string) => void;
  searchQuery: string;
  subShapesExpanded: boolean;
  onToggleSubShapes: () => void;
}

function BranchNodeCluster({
  node,
  side,
  status,
  isSelected,
  onSelect,
  onCycleStatus,
  checkedItems,
  onToggleChecklist,
  searchQuery,
  subShapesExpanded,
  onToggleSubShapes,
}: BranchClusterProps) {
  return (
    <div
      className={cn("flex flex-col", side === "left" ? "lg:items-end" : "lg:items-start")}
    >
      {/* Main Branch Topic Shape */}
      <div className="w-full max-w-md">
        <RoadmapShapeBox
          node={node}
          variant="branch"
          status={status}
          isSelected={isSelected}
          onSelect={onSelect}
          onCycleStatus={onCycleStatus}
          checkedItems={checkedItems}
          searchQuery={searchQuery}
          subShapesExpanded={subShapesExpanded}
          onToggleSubShapes={onToggleSubShapes}
        />
      </div>

      {/* Connected Tree of Clickable Sub-Shapes (Progressive Disclosure) */}
      {subShapesExpanded && (
        <div
          className={cn(
            "border-primary/35 relative mt-2.5 w-full max-w-md space-y-2 border-l-2 border-dashed pl-3.5",
            side === "left" ? "lg:mr-2" : "lg:ml-2",
          )}
        >
          {/* Deliverable Sub-Shape Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {node.deliverables.map((deliverable) => (
              <button
                key={deliverable}
                type="button"
                onClick={onSelect}
                title={`Open ${node.title} drawer for ${deliverable}`}
                className="border-border bg-card/90 text-foreground hover:border-primary hover:bg-accent/50 inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium shadow-2xs transition-colors"
              >
                <FileText className="text-primary size-3 shrink-0" />
                {deliverable}
              </button>
            ))}
          </div>

          {/* Clickable Checklist Sub-Topic Shapes */}
          <div className="space-y-1.5">
            {node.checklist.map((item) => (
              <SubTopicChecklistShape
                key={item.id}
                item={item}
                checked={Boolean(checkedItems[item.id])}
                onToggle={() => onToggleChecklist(item.id)}
                onInspect={onSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * PRIMARY ROADMAP.SH TOPIC / GATE SHAPE BOX
 * ============================================================================ */

interface ShapeBoxProps {
  node: RoadmapNodeData;
  variant: "spine" | "branch" | "defense" | "festival";
  status: NodeStatus;
  isSelected: boolean;
  onSelect: () => void;
  onCycleStatus: () => void;
  checkedItems: Record<string, boolean>;
  searchQuery: string;
  subShapesExpanded: boolean;
  onToggleSubShapes: () => void;
}

function RoadmapShapeBox({
  node,
  variant,
  status,
  isSelected,
  onSelect,
  onCycleStatus,
  checkedItems,
  searchQuery,
  subShapesExpanded,
  onToggleSubShapes,
}: ShapeBoxProps) {
  const isMatch =
    Boolean(searchQuery) &&
    (node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.deliverables.some((d) => d.toLowerCase().includes(searchQuery.toLowerCase())));

  const checkedCount = node.checklist.filter((item) => checkedItems[item.id]).length;
  const totalChecklist = node.checklist.length;

  function handleShapeClick(e: MouseEvent<HTMLButtonElement>) {
    if (e.shiftKey) {
      e.preventDefault();
      onCycleStatus();
      return;
    }
    onSelect();
  }

  function handleContextMenu(e: MouseEvent<HTMLElement>) {
    e.preventDefault();
    onCycleStatus();
  }

  const statusText = status === "completed" ? "Done" : status === "in-progress" ? "Doing" : "Mark";

  return (
    <div
      onContextMenu={handleContextMenu}
      className={cn(
        "bindery-tab-slide group bg-card relative z-10 w-full border border-t-4 px-4 py-3.5 text-left select-none",
        "hover:-translate-y-0.5 hover:border-foreground",
        status === "pending" && variant === "spine" && "border-t-primary border-border",
        status === "pending" && variant === "branch" && "border-t-phase-document border-border",
        status === "pending" && variant === "defense" && "border-t-coral border-coral/35",
        status === "pending" && variant === "festival" && "border-t-coral border-coral/40",
        status === "completed" && "border-t-phase-build border-phase-build/45",
        status === "in-progress" && "border-t-primary border-primary/50",
        isSelected && "ring-primary ring-2 ring-offset-2",
        isMatch && "ring-coral ring-2 ring-offset-2",
      )}
    >
      {/* Top Row: Quick-Toggle Status Pill + Role/Gate Badges */}
      <div className="relative z-20 flex items-center justify-between gap-2 pointer-events-none">
        {/* Direct One-Click Status Cycle Button (sibling, not nested inside main button) */}
        <button
          type="button"
          onClick={onCycleStatus}
          title="Click to cycle status: Pending → In Progress → Done"
          aria-label={`${statusText} — change status for ${node.title}`}
          className={cn(
            "pointer-events-auto inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-transform hover:scale-105",
            status === "completed"
              ? "border-emerald-700/50 bg-emerald-700 text-white"
              : status === "in-progress"
                ? "border-primary/50 bg-primary text-primary-foreground"
                : "border-border bg-background/90 text-muted-foreground hover:border-primary hover:text-foreground",
          )}
        >
          {status === "completed" ? (
            <>
              <Check className="size-3 stroke-[3]" />
              Done
            </>
          ) : status === "in-progress" ? (
            <>
              <Clock className="size-3" />
              Doing
            </>
          ) : (
            <>
              <Circle className="size-2.5" />
              Mark
            </>
          )}
        </button>

        {/* Right Badges: Gate / Role */}
        <div className="flex flex-wrap items-center gap-1.5">
          {node.isFestival ? (
            <Badge variant="coral">
              <Trophy className="size-3" />
              EXPO GATE
            </Badge>
          ) : node.isDefense ? (
            <Badge variant="coral">
              <Flag className="size-3" />
              DEFENSE {node.defenseNumber}
            </Badge>
          ) : null}

          <Badge variant="secondary">
            <RoleIcon role={node.role} className="size-3" />
            {node.track.toUpperCase()}
          </Badge>
        </div>
      </div>

      {/* Main Stretched Action Button (contains its own visible text + status in accessible name) */}
      <button
        type="button"
        onClick={handleShapeClick}
        className="focus-visible:ring-ring mt-2 block w-full cursor-pointer rounded-md text-left after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:ring-2 focus-visible:outline-none"
      >
        <span
          className={cn(
            "group-hover:text-primary block font-display text-lg leading-snug font-extrabold tracking-tight transition-colors",
            status === "completed" &&
              "text-emerald-950 line-through decoration-emerald-600/60 dark:text-emerald-100",
          )}
        >
          {node.title}
          <span className="sr-only"> ({status})</span>
        </span>
        <span className="text-muted-foreground mt-0.5 line-clamp-1 block text-xs font-medium">
          {node.subtitle}
        </span>
      </button>

      {/* Compact Footer Strip inside Shape: Expand/Collapse Sub-Tasks + Open Drawer */}
      <div className="border-border/60 text-muted-foreground relative z-20 pointer-events-none mt-3 flex items-center justify-between border-t pt-2 text-xs">
        <button
          type="button"
          onClick={onToggleSubShapes}
          title={
            subShapesExpanded
              ? "Hide checklist sub-shapes on canvas"
              : "Show checklist sub-shapes on canvas"
          }
          className="hover:text-foreground pointer-events-auto inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium transition-colors"
        >
          <CheckCircle2
            className={cn(
              "size-3.5",
              checkedCount === totalChecklist && totalChecklist > 0
                ? "text-phase-build"
                : "text-primary",
            )}
          />
          <span>
            {checkedCount}/{totalChecklist} tasks
          </span>
          {subShapesExpanded ? (
            <ChevronUp className="size-3.5 opacity-70" />
          ) : (
            <ChevronDown className="size-3.5 opacity-70" />
          )}
        </button>

        <div className="flex items-center gap-2.5">
          {node.guides.length > 0 && (
            <span
              className="inline-flex items-center gap-1 font-mono text-[11px]"
              title={`${node.guides.length} linked guide(s)`}
            >
              <BookOpen className="size-3" />
              {node.guides.length}
            </span>
          )}
          {node.standards?.length || node.templates?.length ? (
            <span
              className="inline-flex items-center gap-1 font-mono text-[11px]"
              title="Includes ISO/IEEE standard & PDF specimen"
            >
              <Layers className="size-3" />
              {(node.standards?.length ?? 0) + (node.templates?.length ?? 0)}
            </span>
          ) : null}
          <span className="text-primary font-sans text-xs font-semibold group-hover:underline">
            Details →
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * CLICKABLE SUB-TOPIC / CHECKLIST CHILD SHAPE
 * ============================================================================ */

function SubTopicChecklistShape({
  item,
  checked,
  onToggle,
  onInspect,
}: {
  item: RoadmapChecklistItem;
  checked: boolean;
  onToggle: () => void;
  onInspect: () => void;
}) {
  return (
    <div
      className={cn(
        "group/item bg-card flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs shadow-2xs transition-all",
        checked
          ? "border-emerald-500/50 bg-linear-to-r from-emerald-500/12 to-emerald-500/5 text-emerald-950 dark:text-emerald-100"
          : "border-border text-foreground hover:border-primary/60",
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
        title="Click to check off this sub-topic task"
      >
        <span
          className={cn(
            "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
            checked
              ? "border-emerald-600 bg-emerald-600 text-white"
              : "border-muted-foreground/50 bg-background group-hover/item:border-primary",
          )}
        >
          {checked && <Check className="size-3 stroke-[3]" />}
        </span>
        <span
          className={cn("text-xs leading-relaxed", checked && "line-through opacity-80")}
        >
          {item.label}
        </span>
      </button>

      <button
        type="button"
        onClick={onInspect}
        title="Inspect milestone details & guides"
        aria-label={`guide — inspect details for ${item.label}`}
        className="text-muted-foreground hover:text-primary shrink-0 cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] opacity-0 transition-opacity group-hover/item:opacity-100 focus:opacity-100"
      >
        guide →
      </button>
    </div>
  );
}
