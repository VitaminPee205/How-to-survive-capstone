"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Flag, X } from "lucide-react";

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
  const { value: dismissed, setValue: setDismissed, hydrated: dismissedHydrated } =
    useLocalStorage<boolean>("csg-continue-journey-dismissed", false);

  const hydrated =
    statusHydrated && checkedHydrated && bookmarksHydrated && dismissedHydrated;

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
    };
  }, [bookmarks, checkedItems, guides, nodeStatuses]);

  if (!hydrated || !stats.hasStarted || dismissed) {
    return null;
  }

  return (
    <section
      aria-label="Your current capstone step"
      className="bg-coral text-coral-foreground border-border-strong border-b-2"
    >
      <div className="mx-auto flex w-full max-w-none flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-[0.06em] uppercase">
            <Flag aria-hidden="true" className="size-3.5 shrink-0" />
            Stop-Flag · Next: {stats.nextNode.title}
          </span>
          <span className="font-mono text-xs opacity-90">
            ({stats.completedMilestones}/{roadmapNodes.length} milestones ·{" "}
            {stats.checkedTasks}/{stats.totalTasks} tasks)
          </span>

          {stats.savedGuides.length > 0 && (
            <span className="inline-flex flex-wrap items-center gap-1.5 text-xs">
              <Bookmark aria-hidden="true" className="size-3.5 shrink-0" />
              {stats.savedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="rounded-sm bg-black/15 px-2 py-0.5 font-medium underline-offset-2 hover:underline dark:bg-black/25"
                >
                  {guide.title}
                </Link>
              ))}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 rounded-md bg-black/20 px-3 py-1.5 font-mono text-xs font-bold tracking-[0.04em] uppercase transition-colors hover:bg-black/30 dark:bg-black/30 dark:hover:bg-black/45"
          >
            Resume roadmap
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
          {stats.nextNode.guides[0] && (
            <Link
              href={`/guides/${stats.nextNode.guides[0].slug}`}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold underline underline-offset-4"
            >
              {stats.nextNode.guides[0].title}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss stop-flag"
          className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center self-start rounded-md transition-colors hover:bg-black/20 dark:hover:bg-black/35 lg:self-center"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  );
}
