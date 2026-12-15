"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Map as MapIcon } from "lucide-react";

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

  if (!hydrated || !stats.hasStarted) {
    return null;
  }

  return (
    <section
      aria-label="Your current capstone step"
      className="mx-auto w-full max-w-6xl px-4 pt-8 sm:px-6 lg:px-8"
    >
      <div className="border-primary/25 bg-primary/5 rounded-2xl border p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-primary font-semibold">
                Continue where you left off
              </span>
              <span className="text-muted-foreground font-mono">
                {stats.completedMilestones}/{roadmapNodes.length} milestones ·{" "}
                {stats.checkedTasks}/{stats.totalTasks} tasks
              </span>
            </div>

            <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight">
              Next: {stats.nextNode.title}
            </h2>

            <div className="mt-2.5 max-w-sm">
              <Progress
                value={stats.percentage}
                label="Overall roadmap progress"
                className="h-1.5"
              />
            </div>

            {stats.savedGuides.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
                  <Bookmark className="text-primary size-3.5" />
                  Saved:
                </span>
                {stats.savedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="border-border bg-card hover:border-primary/40 hover:text-primary inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors"
                  >
                    {guide.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="sm" className="rounded-full">
              <Link href="/roadmap">
                <MapIcon className="size-3.5" />
                Resume roadmap
              </Link>
            </Button>
            {stats.nextNode.guides[0] && (
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <Link href={`/guides/${stats.nextNode.guides[0].slug}`}>
                  {stats.nextNode.guides[0].title}
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
