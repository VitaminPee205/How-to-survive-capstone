"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Flag,
  GraduationCap,
  Layers,
  Map as MapIcon,
  RotateCcw,
  Search,
  Trophy,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  roadmapNodes,
  type RoadmapNodeData,
  type SemesterStage,
} from "@/content/roadmap-data";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

import { RoadmapCanvas } from "./roadmap-canvas";
import { RoadmapDrawer } from "./roadmap-drawer";

type ViewMode = "canvas" | "list";
type TrackFilter = "all" | "pm" | "dev" | "qa";
type StageFilter = "all" | SemesterStage;

const EMPTY_STATUSES: Record<string, "completed" | "in-progress" | "pending"> = {};
const EMPTY_CHECKED: Record<string, boolean> = {};

const STAGES: {
  id: SemesterStage;
  shortLabel: string;
  title: string;
  tagline: string;
  badge: string;
  topRule: string;
}[] = [
  {
    id: "sem1-title",
    shortLabel: "1. Title Defense",
    title: "1st Semester · Part 1: Title & Concept Defense",
    tagline: "Find a client problem, sign the MOA, and pass Title Defense",
    badge: "1ST SEM · DEFENSE 1",
    topRule: "border-t-phase-plan",
  },
  {
    id: "sem1-proposal",
    shortLabel: "2. Proposal Defense",
    title: "1st Semester · Part 2: Requirements & Proposal Defense",
    tagline: "Finish your SRS, Use Case Diagram, SDD, and SPMP for Proposal Defense",
    badge: "1ST SEM · DEFENSE 2",
    topRule: "border-t-phase-document",
  },
  {
    id: "sem2-build-final",
    shortLabel: "3. Final Defense",
    title: "2nd Semester · Part 3: Build, Testing & Final Defense",
    tagline:
      "Build the app, run your STD tests, get client sign-off, and pass Final Defense",
    badge: "2ND SEM · DEFENSE 3",
    topRule: "border-t-phase-build",
  },
  {
    id: "culmination-festival",
    shortLabel: "4. Research Festival",
    title: "Post-Defense · Part 4: The Research Festival & Turnover",
    tagline: "Hardbound manuscript, poster presentation, demo booth & awards",
    badge: "RESEARCH FESTIVAL",
    topRule: "border-t-coral",
  },
];

export function InteractiveRoadmap() {
  const [viewMode, setViewMode] = useState<ViewMode>("canvas");
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNode, setSelectedNode] = useState<RoadmapNodeData | null>(null);
  const [expandAllSubShapes, setExpandAllSubShapes] = useState(false);

  const { value: nodeStatuses = EMPTY_STATUSES, setValue: setNodeStatuses } =
    useLocalStorage<Record<string, "completed" | "in-progress" | "pending">>(
      "csg-roadmap-status-map",
      EMPTY_STATUSES,
    );

  const { value: checkedItems = EMPTY_CHECKED, setValue: setCheckedItems } =
    useLocalStorage<Record<string, boolean>>("csg-roadmap-checklist-map", EMPTY_CHECKED);

  const nextRecommendedNode = useMemo(() => {
    const inProgress = roadmapNodes.find((n) => nodeStatuses[n.id] === "in-progress");
    if (inProgress) return inProgress;
    return (
      roadmapNodes.find((n) => (nodeStatuses[n.id] ?? "pending") !== "completed") ??
      roadmapNodes[0]
    );
  }, [nodeStatuses]);

  const activeStageId: SemesterStage =
    stageFilter !== "all" ? stageFilter : nextRecommendedNode.stage;

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const target = document.getElementById(hash.replace(/^#/, ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const filteredNodes = useMemo(() => {
    return roadmapNodes.filter((node) => {
      if (trackFilter !== "all" && node.track !== "all" && node.track !== trackFilter) {
        return false;
      }
      if (stageFilter !== "all" && node.stage !== stageFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          node.title.toLowerCase().includes(q) ||
          node.subtitle.toLowerCase().includes(q) ||
          node.description.toLowerCase().includes(q) ||
          node.deliverables.some((d) => d.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [trackFilter, stageFilter, searchQuery]);

  const totalChecklistCount = useMemo(() => {
    return roadmapNodes.reduce((sum, node) => sum + node.checklist.length, 0);
  }, []);

  const completedChecklistCount = useMemo(() => {
    return roadmapNodes.reduce(
      (sum, node) =>
        sum + node.checklist.filter((item) => Boolean(checkedItems[item.id])).length,
      0,
    );
  }, [checkedItems]);

  const completedCount = useMemo(() => {
    return Object.values(nodeStatuses).filter((s) => s === "completed").length;
  }, [nodeStatuses]);

  const inProgressCount = useMemo(() => {
    return Object.values(nodeStatuses).filter((s) => s === "in-progress").length;
  }, [nodeStatuses]);

  const progressPercentage = Math.round((completedCount / roadmapNodes.length) * 100);

  function handleStatusChange(
    id: string,
    newStatus: "completed" | "in-progress" | "pending",
  ) {
    setNodeStatuses((prev) => ({
      ...(prev ?? {}),
      [id]: newStatus,
    }));
  }

  function handleCycleNodeStatus(id: string) {
    const current = nodeStatuses[id] ?? "pending";
    const nextOrder: Record<
      "pending" | "in-progress" | "completed",
      "pending" | "in-progress" | "completed"
    > = {
      pending: "in-progress",
      "in-progress": "completed",
      completed: "pending",
    };
    handleStatusChange(id, nextOrder[current]);
  }

  function handleToggleChecklist(itemId: string, parentNode?: RoadmapNodeData) {
    const nextCheckedValue = !Boolean(checkedItems?.[itemId]);
    const updatedChecked = {
      ...(checkedItems ?? {}),
      [itemId]: nextCheckedValue,
    };
    setCheckedItems(updatedChecked);

    const targetNode =
      parentNode ??
      roadmapNodes.find((n) => n.checklist.some((item) => item.id === itemId));
    if (targetNode) {
      const allDone = targetNode.checklist.every((item) =>
        Boolean(updatedChecked[item.id]),
      );
      const anyDone = targetNode.checklist.some((item) =>
        Boolean(updatedChecked[item.id]),
      );
      if (allDone) {
        handleStatusChange(targetNode.id, "completed");
      } else if (anyDone && (nodeStatuses[targetNode.id] ?? "pending") === "pending") {
        handleStatusChange(targetNode.id, "in-progress");
      }
    }
  }

  function handleResetProgress() {
    if (
      window.confirm("Are you sure you want to reset your capstone roadmap progress?")
    ) {
      setNodeStatuses({});
      setCheckedItems({});
    }
  }

  const currentIndex = selectedNode
    ? filteredNodes.findIndex((n) => n.id === selectedNode.id)
    : -1;

  function handleNavigateNode(direction: "prev" | "next") {
    if (currentIndex === -1) return;
    const nextIdx = direction === "prev" ? currentIndex - 1 : currentIndex + 1;
    if (nextIdx >= 0 && nextIdx < filteredNodes.length) {
      setSelectedNode(filteredNodes[nextIdx]);
    }
  }

  const nextNodeCheckedCount = nextRecommendedNode.checklist.filter((item) =>
    Boolean(checkedItems[item.id]),
  ).length;

  return (
    <div className="mt-6 space-y-5">
      {/* Folded Stop-Flag Spotlight */}
      {completedCount < roadmapNodes.length && (
        <div className="border-t-coral border-border bg-card flex flex-col gap-3 border border-t-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-extrabold tracking-tight">
              {nextRecommendedNode.title}{" "}
              <span className="text-muted-foreground font-sans text-sm font-normal">
                — {nextRecommendedNode.subtitle}
              </span>
            </h2>
            <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-coral font-bold uppercase">
                {completedCount === 0 && completedChecklistCount === 0
                  ? "START HERE"
                  : "NEXT MILESTONE"}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {nextRecommendedNode.stageLabel} · {nextNodeCheckedCount}/
                {nextRecommendedNode.checklist.length} tasks
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            <Button
              type="button"
              variant="coral"
              size="sm"
              onClick={() => setSelectedNode(nextRecommendedNode)}
              className="cursor-pointer"
            >
              Open checklist
              <ArrowRight className="size-3.5" />
            </Button>
            {stageFilter !== nextRecommendedNode.stage ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStageFilter(nextRecommendedNode.stage)}
                className="cursor-pointer"
              >
                Focus stage
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStageFilter("all")}
                className="cursor-pointer"
              >
                All stages
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Bindery Control & Progress Console */}
      <div className="border-border-strong bg-card rounded-xl border-2 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="text-foreground font-bold">
                {completedCount}/{roadmapNodes.length} MILESTONES ·{" "}
                {completedChecklistCount}/{totalChecklistCount} TASKS ({progressPercentage}
                %)
              </span>
              {(completedCount > 0 ||
                inProgressCount > 0 ||
                completedChecklistCount > 0) && (
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="text-muted-foreground hover:text-foreground inline-flex cursor-pointer items-center gap-1 underline underline-offset-2"
                >
                  <RotateCcw className="size-3" />
                  Reset
                </button>
              )}
            </div>
            <Progress value={progressPercentage} label="Roadmap completion" />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            {viewMode === "canvas" && (
              <button
                type="button"
                onClick={() => setExpandAllSubShapes((prev) => !prev)}
                className={cn(
                  "border-border inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors",
                  expandAllSubShapes
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform",
                    expandAllSubShapes && "rotate-180",
                  )}
                />
                {expandAllSubShapes ? "Collapse tasks" : "Expand all tasks"}
              </button>
            )}

            <div className="border-border bg-muted flex shrink-0 items-center rounded-md border p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("canvas")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-bold transition-colors",
                  viewMode === "canvas"
                    ? "bg-card text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <MapIcon className="text-primary size-3.5" />
                Graph
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-bold transition-colors",
                  viewMode === "list"
                    ? "bg-card text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Layers className="text-coral size-3.5" />
                Sheets
              </button>
            </div>
          </div>
        </div>

        <div className="border-border mt-3 flex flex-col gap-2.5 border-t border-dashed pt-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[
              { id: "all", label: "All stages" },
              { id: "sem1-title", label: "1. Title" },
              { id: "sem1-proposal", label: "2. Proposal" },
              { id: "sem2-build-final", label: "3. Final" },
              { id: "culmination-festival", label: "4. Festival" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id as StageFilter)}
                className={cn(
                  "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
                  stageFilter === st.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground",
                )}
              >
                {st.label}
              </button>
            ))}

            <span aria-hidden="true" className="text-border mx-1 hidden sm:inline">
              |
            </span>

            {[
              { id: "all", label: "All roles" },
              { id: "pm", label: "PM" },
              { id: "dev", label: "Dev" },
              { id: "qa", label: "QA" },
            ].map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setTrackFilter(track.id as TrackFilter)}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors",
                  trackFilter === track.id
                    ? "bg-secondary text-secondary-foreground font-bold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {track.label}
              </button>
            ))}

            {(trackFilter !== "all" || stageFilter !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setTrackFilter("all");
                  setStageFilter("all");
                  setSearchQuery("");
                }}
                className="text-muted-foreground hover:text-foreground ml-1 cursor-pointer text-xs underline underline-offset-2"
              >
                Reset
              </button>
            )}
          </div>

          <div className="relative w-full lg:w-52">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Filter milestones"
              placeholder="Filter milestones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary w-full rounded-md border py-1.5 pr-3 pl-8 text-xs focus-visible:ring-1 focus-visible:outline-none"
            />
          </div>
        </div>
      </div>

      {viewMode === "canvas" ? (
        <RoadmapCanvas
          nodes={filteredNodes}
          selectedNodeId={selectedNode?.id ?? null}
          onSelectNode={(node) => setSelectedNode(node)}
          nodeStatuses={nodeStatuses}
          onCycleNodeStatus={handleCycleNodeStatus}
          checkedItems={checkedItems}
          onToggleChecklist={handleToggleChecklist}
          searchQuery={searchQuery}
          expandAllSubShapes={expandAllSubShapes}
          activeStageId={activeStageId}
          nextRecommendedNodeId={nextRecommendedNode.id}
        />
      ) : (
        <div className="space-y-8">
          {STAGES.map((stage) => {
            const stageNodes = filteredNodes.filter((n) => n.stage === stage.id);
            if (stageNodes.length === 0) return null;

            return (
              <section
                key={stage.id}
                className={cn(
                  "border-border bg-card border border-t-4 p-6",
                  stage.topRule,
                )}
              >
                <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <div className="flex items-center gap-2.5">
                    {stage.id === "sem1-title" && (
                      <GraduationCap className="text-phase-plan size-5" />
                    )}
                    {stage.id === "sem1-proposal" && (
                      <Flag className="text-phase-document size-5" />
                    )}
                    {stage.id === "sem2-build-final" && (
                      <Award className="text-phase-build size-5" />
                    )}
                    {stage.id === "culmination-festival" && (
                      <Trophy className="text-coral size-5" />
                    )}
                    <div>
                      <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                        {stage.title}
                      </h2>
                      <p className="text-muted-foreground mt-0.5 text-sm">
                        {stage.tagline}
                      </p>
                    </div>
                  </div>

                  <Badge variant="outline">{stage.badge}</Badge>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {stageNodes.map((node) => {
                    const status = nodeStatuses[node.id] ?? "pending";
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNode(node)}
                        className={cn(
                          "bindery-tab-slide flex cursor-pointer flex-col rounded-xl border p-4 text-left hover:-translate-y-0.5",
                          node.isFestival || node.isDefense
                            ? "border-coral/40 bg-coral-wash/35"
                            : status === "completed"
                              ? "border-phase-build/40 bg-phase-build/8"
                              : "bg-background border-border hover:border-foreground",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-display text-sm font-bold">
                            {status === "completed" ? (
                              <CheckCircle2 className="text-phase-build size-4" />
                            ) : status === "in-progress" ? (
                              <Clock className="text-primary size-4" />
                            ) : (
                              <span className="border-muted-foreground/50 size-3.5 rounded-xs border" />
                            )}
                            {node.title}
                          </span>
                          <div className="flex items-center gap-1">
                            {node.isFestival ? (
                              <Badge variant="coral">FESTIVAL</Badge>
                            ) : node.isDefense ? (
                              <Badge variant="coral">DEFENSE {node.defenseNumber}</Badge>
                            ) : null}
                            <Badge variant="secondary">
                              {node.track.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-primary mt-1 text-xs font-semibold">
                          {node.subtitle}
                        </p>
                        <p className="text-muted-foreground mt-2 line-clamp-2 text-xs leading-relaxed">
                          {node.description}
                        </p>
                        <span className="text-primary mt-3 inline-flex items-center gap-1 font-mono text-xs font-bold">
                          Inspect checklist
                          <ArrowRight aria-hidden="true" className="size-3" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <RoadmapDrawer
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        status={selectedNode ? (nodeStatuses[selectedNode.id] ?? "pending") : "pending"}
        onStatusChange={handleStatusChange}
        checkedItems={checkedItems}
        onToggleChecklist={handleToggleChecklist}
        onNavigateNode={handleNavigateNode}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex >= 0 && currentIndex < filteredNodes.length - 1}
      />
    </div>
  );
}
