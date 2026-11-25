"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Filter,
  Flag,
  GraduationCap,
  Layers,
  Map as MapIcon,
  RotateCcw,
  Search,
  Sparkles,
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
  badgeColor: string;
}[] = [
  {
    id: "sem1-title",
    shortLabel: "1. Title Defense",
    title: "1st Semester · Part 1: Title & Concept Defense",
    tagline: "Problem discovery, bilateral client MOA & Gate 1 Title Defense",
    badge: "1st Sem · Defense 1",
    badgeColor: "border-blue-500/40 text-blue-700 dark:text-blue-300 bg-blue-500/10",
  },
  {
    id: "sem1-proposal",
    shortLabel: "2. Proposal Defense",
    title: "1st Semester · Part 2: Requirements & Proposal Defense",
    tagline: "SRS, Master Use Case Diagram, SDD, SPMP & Gate 2 Proposal Defense",
    badge: "1st Sem · Defense 2",
    badgeColor: "border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10",
  },
  {
    id: "sem2-build-final",
    shortLabel: "3. Final Defense",
    title: "2nd Semester · Part 3: Build, Testing & Final Defense",
    tagline: "Full build, staging deploy, STD test evidence, UAT & Gate 3 Final Defense",
    badge: "2nd Sem · Defense 3",
    badgeColor:
      "border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10",
  },
  {
    id: "culmination-festival",
    shortLabel: "4. Research Festival",
    title: "Post-Defense · Part 4: The Research Festival & Turnover",
    tagline: "Hardbound manuscript, poster presentation, demo booth & awards",
    badge: "🏆 Research Festival",
    badgeColor:
      "border-purple-500/40 text-purple-700 dark:text-purple-300 bg-purple-500/10",
  },
];

export function InteractiveRoadmap() {
  const [viewMode, setViewMode] = useState<ViewMode>("canvas");
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNode, setSelectedNode] = useState<RoadmapNodeData | null>(null);
  const [expandAllSubShapes, setExpandAllSubShapes] = useState(false);

  // Persistent user progress in localStorage
  const { value: nodeStatuses = EMPTY_STATUSES, setValue: setNodeStatuses } =
    useLocalStorage<Record<string, "completed" | "in-progress" | "pending">>(
      "csg-roadmap-status-map",
      EMPTY_STATUSES,
    );

  const { value: checkedItems = EMPTY_CHECKED, setValue: setCheckedItems } =
    useLocalStorage<Record<string, boolean>>("csg-roadmap-checklist-map", EMPTY_CHECKED);

  // Identify the student's current recommended milestone & active stage so they aren't overwhelmed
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

  // Support URL hash navigation from Homepage PhaseCards (#phase-plan, #phase-build, #phase-document, #phase-defend)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const target = document.getElementById(hash.replace(/^#/, ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Filter nodes according to track, stage, and search query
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

  // Overall progress metrics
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

    // Sync parent node status automatically when sub-shapes are checked off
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

  // Drawer Prev/Next navigation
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
    <div className="mt-8 space-y-6">
      {/* ================= ANTI-OVERWHELM: NEXT RECOMMENDED STEP SPOTLIGHT ================= */}
      {completedCount < roadmapNodes.length && (
        <div className="border-primary/30 bg-primary/5 rounded-3xl border p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-primary text-primary-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold">
                  <Compass className="size-3.5" />
                  {completedCount === 0 && completedChecklistCount === 0
                    ? "Start Here · Step 1 of 15"
                    : "Your Next Recommended Milestone"}
                </span>
                <span className="text-muted-foreground font-mono text-xs">
                  {nextRecommendedNode.stageLabel} · {nextNodeCheckedCount}/
                  {nextRecommendedNode.checklist.length} tasks done
                </span>
              </div>
              <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight">
                {nextRecommendedNode.title}:{" "}
                <span className="text-primary font-normal italic">
                  {nextRecommendedNode.subtitle}
                </span>
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                {nextRecommendedNode.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                onClick={() => setSelectedNode(nextRecommendedNode)}
                className="cursor-pointer rounded-full"
              >
                Open Step &amp; Checklist
                <ArrowRight className="size-4" />
              </Button>
              {stageFilter !== nextRecommendedNode.stage ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStageFilter(nextRecommendedNode.stage)}
                  className="cursor-pointer rounded-full"
                >
                  Focus only on this stage
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStageFilter("all")}
                  className="cursor-pointer rounded-full"
                >
                  Show all 4 stages
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= STICKY CONTROL & PROGRESS BANNER ================= */}
      <div className="border-border bg-card/85 sticky top-16 z-30 rounded-3xl border p-4 shadow-sm backdrop-blur-md sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Progress Bar & Stats */}
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
              <span className="text-foreground flex items-center gap-1.5 font-semibold">
                <Sparkles className="text-primary size-3.5" />
                Your Capstone Roadmap Progress
              </span>
              <span className="text-muted-foreground font-mono font-medium">
                {completedCount} / {roadmapNodes.length} Milestones ({progressPercentage}
                %)
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2.5" />
            <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-emerald-500" />
                {completedCount} Completed
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-blue-500" />
                {inProgressCount} In Progress
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="text-primary size-3.5" />
                {completedChecklistCount}/{totalChecklistCount} Sub-tasks Checked
              </span>
              {(completedCount > 0 ||
                inProgressCount > 0 ||
                completedChecklistCount > 0) && (
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="text-muted-foreground hover:text-foreground ml-auto inline-flex cursor-pointer items-center gap-1 underline underline-offset-2"
                >
                  <RotateCcw className="size-3" />
                  Reset Progress
                </button>
              )}
            </div>
          </div>

          {/* View Mode & Detail Density Switcher */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            {viewMode === "canvas" && (
              <button
                type="button"
                onClick={() => setExpandAllSubShapes((prev) => !prev)}
                className={cn(
                  "border-border inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-3 py-1.5 text-xs font-medium transition-colors",
                  expandAllSubShapes
                    ? "border-primary/40 bg-primary/10 text-primary font-semibold"
                    : "bg-background text-muted-foreground hover:text-foreground",
                )}
                title="Toggle between focused view (current stage sub-tasks expanded) and full view (all 61 sub-tasks expanded)"
              >
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform",
                    expandAllSubShapes && "rotate-180",
                  )}
                />
                {expandAllSubShapes ? "Guided Density" : "Expand All 61 Sub-Tasks"}
              </button>
            )}

            <div className="border-border bg-muted/60 flex shrink-0 items-center rounded-2xl border p-1">
              <button
                type="button"
                onClick={() => setViewMode("canvas")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                  viewMode === "canvas"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <MapIcon className="text-primary size-3.5" />
                Visual Graph
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all",
                  viewMode === "list"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Layers className="size-3.5 text-amber-500" />
                Stage Cards
              </button>
            </div>
          </div>
        </div>

        {/* Semester & Defense Stage Filter Bar (Primary Anti-Overwhelm Control) */}
        <div className="border-border/60 mt-4 flex flex-col gap-3 border-t pt-3.5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-muted-foreground mr-1 font-medium">Focus stage:</span>
            {[
              { id: "all", label: "All 4 Stages" },
              { id: "sem1-title", label: "1. Title Defense" },
              { id: "sem1-proposal", label: "2. Proposal Defense" },
              { id: "sem2-build-final", label: "3. Final Defense" },
              { id: "culmination-festival", label: "4. Research Festival" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id as StageFilter)}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  stageFilter === st.id
                    ? "border-primary bg-primary text-primary-foreground font-semibold shadow-2xs"
                    : "border-border/80 bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-56">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter milestones..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary w-full rounded-full border py-1.5 pr-3 pl-8 text-xs focus-visible:ring-1 focus-visible:outline-none"
            />
          </div>
        </div>

        {/* Role Track Filters */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground mr-1 flex items-center gap-1 text-xs font-medium">
            <Filter className="size-3" />
            Role:
          </span>
          {[
            { id: "all", label: "All Roles" },
            { id: "pm", label: "Project Manager" },
            { id: "dev", label: "Developer" },
            { id: "qa", label: "QA Tester" },
          ].map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => setTrackFilter(track.id as TrackFilter)}
              className={cn(
                "cursor-pointer rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                trackFilter === track.id
                  ? "border-primary/40 bg-primary/15 text-primary border font-semibold"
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
              className="text-muted-foreground hover:text-foreground ml-2 cursor-pointer text-xs underline underline-offset-2"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* ================= MAIN VIEW DISPLAY ================= */}
      {viewMode === "canvas" ? (
        <div className="border-border bg-card/40 rounded-3xl border p-4 sm:p-8">
          <div className="mx-auto mb-6 max-w-xl text-center">
            <h2 className="font-serif text-2xl font-semibold">The Interactive Journey</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              {expandAllSubShapes
                ? "Showing all 15 milestones and 61 checklist sub-shapes. Click any box to open its guide or check off tasks."
                : "Guided view: sub-tasks are expanded for your active stage so you can focus on one defense gate at a time."}
            </p>
          </div>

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
          />
        </div>
      ) : (
        /* Semester Stages Breakdown View */
        <div className="space-y-8">
          {STAGES.map((stage) => {
            const stageNodes = filteredNodes.filter((n) => n.stage === stage.id);
            if (stageNodes.length === 0) return null;

            return (
              <section
                key={stage.id}
                className="border-border bg-card rounded-3xl border p-6 shadow-sm"
              >
                <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <div className="flex items-center gap-2.5">
                    {stage.id === "sem1-title" && (
                      <GraduationCap className="size-5 text-blue-500" />
                    )}
                    {stage.id === "sem1-proposal" && (
                      <Flag className="size-5 text-amber-500" />
                    )}
                    {stage.id === "sem2-build-final" && (
                      <Award className="size-5 text-emerald-500" />
                    )}
                    {stage.id === "culmination-festival" && (
                      <Trophy className="size-5 text-purple-500" />
                    )}
                    <div>
                      <h2 className="font-serif text-xl font-semibold sm:text-2xl">
                        {stage.title}
                      </h2>
                      <p className="text-muted-foreground mt-0.5 text-sm">
                        {stage.tagline}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className={cn("font-mono text-xs", stage.badgeColor)}
                  >
                    {stage.badge}
                  </Badge>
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
                          "flex cursor-pointer flex-col rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
                          node.isFestival && "border-purple-500/40 bg-purple-500/5",
                          node.isDefense && "border-amber-500/40 bg-amber-500/5",
                          status === "completed"
                            ? "border-emerald-500/30 bg-emerald-500/5"
                            : "bg-background border-border hover:border-primary/40",
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-sm font-semibold">
                            {status === "completed" ? (
                              <CheckCircle2 className="size-4 text-emerald-500" />
                            ) : status === "in-progress" ? (
                              <Clock className="size-4 animate-pulse text-blue-500" />
                            ) : (
                              <span className="border-muted-foreground/40 size-3.5 rounded-full border" />
                            )}
                            {node.title}
                          </span>
                          <div className="flex items-center gap-1">
                            {node.isFestival ? (
                              <Badge
                                variant="outline"
                                className="border-amber-500 bg-amber-500/10 font-mono text-[10px] text-amber-600"
                              >
                                FESTIVAL
                              </Badge>
                            ) : node.isDefense ? (
                              <Badge
                                variant="outline"
                                className="border-amber-500 bg-amber-500/10 font-mono text-[10px] text-amber-600"
                              >
                                DEFENSE {node.defenseNumber}
                              </Badge>
                            ) : null}
                            <Badge variant="secondary" className="font-mono text-[10px]">
                              {node.track.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-primary mt-1 text-xs font-medium">
                          {node.subtitle}
                        </p>
                        <p className="text-muted-foreground mt-2 line-clamp-2 text-xs leading-relaxed">
                          {node.description}
                        </p>
                        <span className="text-primary mt-3 inline-flex items-center gap-1 text-xs font-medium">
                          Inspect &amp; Defense Checklist →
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

      {/* ================= INTERACTIVE NODE DRAWER ================= */}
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
