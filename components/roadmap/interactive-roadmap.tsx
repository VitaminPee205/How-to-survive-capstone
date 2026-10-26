"use client";

import { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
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
  title: string;
  tagline: string;
  badge: string;
  badgeColor: string;
}[] = [
  {
    id: "sem1-title",
    title: "1st Semester · Part 1: Title & Concept Defense",
    tagline: "Problem discovery, bilateral client MOA & Gate 1 Title Defense",
    badge: "1st Sem · Defense 1",
    badgeColor: "border-blue-500/40 text-blue-700 dark:text-blue-300 bg-blue-500/10",
  },
  {
    id: "sem1-proposal",
    title: "1st Semester · Part 2: Requirements & Proposal Defense",
    tagline: "SRS, Master Use Case Diagram, SDD, SPMP & Gate 2 Proposal Defense",
    badge: "1st Sem · Defense 2",
    badgeColor: "border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10",
  },
  {
    id: "sem2-build-final",
    title: "2nd Semester · Part 3: Build, Testing & Final Defense",
    tagline: "Full build, staging deploy, STD test evidence, UAT & Gate 3 Final Defense",
    badge: "2nd Sem · Defense 3",
    badgeColor:
      "border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10",
  },
  {
    id: "culmination-festival",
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

  // Persistent user progress in localStorage
  const { value: nodeStatuses = EMPTY_STATUSES, setValue: setNodeStatuses } =
    useLocalStorage<Record<string, "completed" | "in-progress" | "pending">>(
      "csg-roadmap-status-map",
      EMPTY_STATUSES,
    );

  const { value: checkedItems = EMPTY_CHECKED, setValue: setCheckedItems } =
    useLocalStorage<Record<string, boolean>>("csg-roadmap-checklist-map", EMPTY_CHECKED);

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

  function handleToggleChecklist(itemId: string) {
    setCheckedItems((prev) => ({
      ...(prev ?? {}),
      [itemId]: !Boolean(prev?.[itemId]),
    }));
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

  return (
    <div className="mt-8 space-y-6">
      {/* ================= STICKY CONTROL & PROGRESS BANNER ================= */}
      <div className="border-border bg-card/80 sticky top-16 z-30 rounded-3xl border p-4 shadow-sm backdrop-blur-md sm:p-5">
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
            <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-emerald-500" />
                {completedCount} Completed
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-blue-500" />
                {inProgressCount} In Progress
              </span>
              {completedCount > 0 && (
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

          {/* View Mode Switcher */}
          <div className="border-border bg-muted/60 flex shrink-0 items-center self-start rounded-2xl border p-1 lg:self-center">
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
              Visual Roadmap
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
              Semester Stages
            </button>
          </div>
        </div>

        {/* Filter Pills & Search */}
        <div className="border-border/60 mt-4 flex flex-col gap-3 border-t pt-4 md:flex-row md:items-center md:justify-between">
          {/* Track Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-1 flex items-center gap-1 text-xs font-medium">
              <Filter className="size-3" />
              Track:
            </span>
            {[
              { id: "all", label: "All Tracks" },
              { id: "pm", label: "💼 Project Manager" },
              { id: "dev", label: "💻 Developer" },
              { id: "qa", label: "🧪 QA Tester" },
            ].map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setTrackFilter(track.id as TrackFilter)}
                className={cn(
                  "cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                  trackFilter === track.id
                    ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                )}
              >
                {track.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-56">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter roadmap nodes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary w-full rounded-full border py-1 pr-3 pl-8 text-xs focus-visible:ring-1 focus-visible:outline-none"
            />
          </div>
        </div>

        {/* Semester & Defense Stage Filter Bar */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted-foreground mr-1 text-xs font-medium">Stage:</span>
          {[
            { id: "all", label: "All Stages (Full Journey)" },
            { id: "sem1-title", label: "1st Sem: Title (Defense 1)" },
            { id: "sem1-proposal", label: "1st Sem: Proposal (Defense 2)" },
            { id: "sem2-build-final", label: "2nd Sem: Final (Defense 3)" },
            { id: "culmination-festival", label: "🏆 Research Festival" },
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStageFilter(st.id as StageFilter)}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
                stageFilter === st.id
                  ? "border-primary bg-primary/10 text-primary font-semibold"
                  : "border-border/60 bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {st.label}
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
          <div className="mx-auto mb-6 max-w-lg text-center">
            <h2 className="font-serif text-2xl font-semibold">The Interactive Journey</h2>
            <p className="text-muted-foreground mt-1 text-xs">
              Two defenses in 1st Sem · Final Defense in 2nd Sem · The Research Festival
              &amp; Expo
            </p>
          </div>

          <RoadmapCanvas
            nodes={filteredNodes}
            selectedNodeId={selectedNode?.id ?? null}
            onSelectNode={(node) => setSelectedNode(node)}
            nodeStatuses={nodeStatuses}
            searchQuery={searchQuery}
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
                      <p className="text-muted-foreground mt-0.5 text-xs">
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
                          <span className="flex items-center gap-1.5 text-xs font-semibold">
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
                                className="border-amber-500 bg-amber-500/10 font-mono text-[9px] text-amber-600"
                              >
                                FESTIVAL
                              </Badge>
                            ) : node.isDefense ? (
                              <Badge
                                variant="outline"
                                className="border-amber-500 bg-amber-500/10 font-mono text-[9px] text-amber-600"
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
                        <p className="text-muted-foreground mt-2 line-clamp-2 text-xs">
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
