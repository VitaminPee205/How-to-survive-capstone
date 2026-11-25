"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Compass,
  Map as MapIcon,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { roadmapNodes } from "@/content/roadmap-data";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { GuideSummary } from "@/lib/types";

const EMPTY_STATUSES: Record<string, "completed" | "in-progress" | "pending"> = {};
const EMPTY_CHECKED: Record<string, boolean> = {};

export function ContinueJourney({ guides }: { guides: GuideSummary[] }) {
  const { value: nodeStatuses = EMPTY_STATUSES, hydrated: statusHydrated } =
    useLocalStorage<Record<string, "completed" | "in-progress" | "pending">>(
      "csg-roadmap-status-map",
      EMPTY_STATUSES,
    );
  const { value: checkedItems = EMPTY_CHECKED, hydrated: checkedHydrated } =
    useLocalStorage<Record<string, boolean>>("csg-roadmap-checklist-map", EMPTY_CHECKED);
  const { bookmarks, hydrated: bookmarksHydrated } = useBookmarks();

  const hydrated = statusHydrated && checkedHydrated && bookmarksHydrated;

  const stats = useMemo(() => {
    const completedMilestones = Object.values(nodeStatuses).filter(
      (s) => s === "completed",
    ).length;
    const inProgressMilestones = Object.values(nodeStatuses).filter(
      (s) => s === "in-progress",
    ).length;
    const checkedTasks = Object.values(checkedItems).filter(Boolean).length;
    const totalTasks = roadmapNodes.reduce((sum, n) => sum + n.checklist.length, 0);

    const nextNode =
      roadmapNodes.find((n) => nodeStatuses[n.id] === "in-progress") ??
      roadmapNodes.find((n) => (nodeStatuses[n.id] ?? "pending") !== "completed") ??
      roadmapNodes[0];

    const savedGuides = bookmarks
      .map((slug) => guides.find((g) => g.slug === slug))
      .filter((g): g is GuideSummary => Boolean(g))
      .slice(0, 3);

    const hasStarted =
      completedMilestones > 0 ||
      inProgressMilestones > 0 ||
      checkedTasks > 0 ||
      savedGuides.length > 0;

    return {
      completedMilestones,
      checkedTasks,
      totalTasks,
      nextNode,
      savedGuides,
      hasStarted,
      percentage: Math.round((completedMilestones / roadmapNodes.length) * 100),
    };
  }, [bookmarks, checkedItems, guides, nodeStatuses]);

  return (
    <section
      aria-label="Your current capstone step"
      className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 lg:px-8"
    >
      {hydrated && stats.hasStarted ? (
        <div className="border-primary/30 bg-primary/5 rounded-3xl border p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="bg-primary text-primary-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-semibold">
                  <Sparkles className="size-3.5" />
                  Continue where you left off
                </span>
                <span className="text-muted-foreground font-mono">
                  {stats.completedMilestones}/{roadmapNodes.length} milestones ·{" "}
                  {stats.checkedTasks}/{stats.totalTasks} tasks checked
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight">
                Next up: {stats.nextNode.title}
              </h2>
              <p className="text-muted-foreground mt-1 max-w-2xl text-sm leading-relaxed">
                {stats.nextNode.description}
              </p>

              <div className="mt-3 max-w-md">
                <Progress
                  value={stats.percentage}
                  label="Overall roadmap progress"
                  className="h-2"
                />
              </div>

              {stats.savedGuides.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-muted-foreground inline-flex items-center gap-1 text-xs font-medium">
                    <Bookmark className="text-primary size-3.5" />
                    Saved guides:
                  </span>
                  {stats.savedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="border-border bg-card hover:border-primary/40 hover:text-primary inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                    >
                      {guide.title}
                      <ArrowRight className="size-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild className="rounded-full">
                <Link href="/roadmap">
                  <MapIcon className="size-4" />
                  Resume roadmap
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              {stats.nextNode.guides[0] && (
                <Button asChild variant="outline" className="rounded-full">
                  <Link href={`/guides/${stats.nextNode.guides[0].slug}`}>
                    Read: {stats.nextNode.guides[0].title}
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="border-border bg-card rounded-3xl border p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="bg-primary/10 text-primary mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-2xl">
                <Compass className="size-5" />
              </span>
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-primary text-xs font-semibold">
                    Feeling overwhelmed? Start with Week 1 only
                  </span>
                  <span className="border-border bg-muted/60 text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs">
                    8 min to get oriented
                  </span>
                </div>
                <h2 className="mt-1 font-serif text-xl font-semibold sm:text-2xl">
                  You do not need to read every guide or finish all 4 documents today
                </h2>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Start by reading{" "}
                  <strong className="text-foreground">What Capstone Actually Is</strong>,
                  then check off your first 3 tasks in{" "}
                  <strong className="text-foreground">Stage 1 (Title Defense)</strong> on
                  the roadmap. Your progress saves automatically in this browser.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <Button asChild className="rounded-full">
                <Link href="/guides/what-capstone-actually-is">
                  <CheckCircle2 className="size-4" />
                  Read Guide #1 (8 min)
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/roadmap">
                  Open Stage 1 Roadmap
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
