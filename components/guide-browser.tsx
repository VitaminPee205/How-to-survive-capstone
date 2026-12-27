"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { Bookmark, Filter, Search, SlidersHorizontal, X } from "lucide-react";

import { GuideCard } from "@/components/guide-card";
import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { pillarMeta } from "@/content/pillars";
import { phaseMeta } from "@/content/phases";
import { PILLARS, PHASES, type GuideSummary, type Phase, type Pillar } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortOrder = "recommended" | "newest" | "title";

type GuideFilters = {
  query: string;
  pillar: Pillar | "all";
  phase: Phase | "all";
  sort: SortOrder;
  savedOnly: boolean;
};

const SORT_ORDERS: SortOrder[] = ["recommended", "newest", "title"];
const DEFAULT_FILTERS: GuideFilters = {
  query: "",
  pillar: "all",
  phase: "all",
  sort: "recommended",
  savedOnly: false,
};
const URL_CHANGE_EVENT = "csg-guide-filters";

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_CHANGE_EVENT, onChange);
  };
}

function getUrlSearch() {
  return window.location.search;
}

function getServerUrlSearch() {
  return "";
}

function parseFilters(search: string): GuideFilters {
  const params = new URLSearchParams(search);
  const pillar = params.get("pillar");
  const phase = params.get("phase");
  const sort = params.get("sort");

  return {
    query: params.get("q") ?? "",
    pillar:
      pillar && (PILLARS as readonly string[]).includes(pillar)
        ? (pillar as Pillar)
        : "all",
    phase: phase && (PHASES as readonly string[]).includes(phase) ? (phase as Phase) : "all",
    sort: sort && SORT_ORDERS.includes(sort as SortOrder) ? (sort as SortOrder) : "recommended",
    savedOnly: params.get("saved") === "1",
  };
}

function writeFilters(filters: GuideFilters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.pillar !== "all") params.set("pillar", filters.pillar);
  if (filters.phase !== "all") params.set("phase", filters.phase);
  if (filters.sort !== "recommended") params.set("sort", filters.sort);
  if (filters.savedOnly) params.set("saved", "1");

  const search = params.toString();
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`,
  );
  window.dispatchEvent(new Event(URL_CHANGE_EVENT));
}

type HeadingLink = { id: string; text: string };

function matchesQuery(guide: GuideSummary, headings: HeadingLink[], query: string) {
  if (!query) return true;
  const haystack = [
    guide.title,
    guide.description,
    ...guide.tags,
    ...headings.map((heading) => heading.text),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function getMatchedHeadings(headings: HeadingLink[], query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return headings.filter((heading) => heading.text.toLowerCase().includes(normalized));
}

export function GuideBrowser({
  guides,
  headingsBySlug = {},
}: {
  guides: GuideSummary[];
  headingsBySlug?: Record<string, HeadingLink[]>;
}) {
  const search = useSyncExternalStore(
    subscribeToUrl,
    getUrlSearch,
    getServerUrlSearch,
  );
  const filters = useMemo(() => parseFilters(search), [search]);
  const { query, pillar, phase, sort, savedOnly } = filters;
  const inputRef = useRef<HTMLInputElement>(null);
  const { bookmarks, hydrated } = useBookmarks();

  function updateFilters(next: Partial<GuideFilters>) {
    writeFilters({ ...filters, ...next });
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      inputRef.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const list = guides.filter((guide) => {
      if (!matchesQuery(guide, headingsBySlug[guide.slug] ?? [], query.trim())) {
        return false;
      }
      if (pillar !== "all" && guide.pillar !== pillar) return false;
      if (phase !== "all" && guide.phase !== phase) return false;
      if (savedOnly && !bookmarks.includes(guide.slug)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "newest") return b.updated.localeCompare(a.updated);
      if (sort === "title") return a.title.localeCompare(b.title);
      return 0;
    });
  }, [bookmarks, guides, headingsBySlug, phase, pillar, query, savedOnly, sort]);

  const hasFilters = query.length > 0 || pillar !== "all" || phase !== "all" || savedOnly;

  function resetFilters() {
    updateFilters(DEFAULT_FILTERS);
  }

  return (
    <div>
      <div className="border-border-strong bg-card rounded-xl border-2 p-4 sm:p-5 md:sticky md:top-[63px] md:z-30">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            />
            <label htmlFor="guide-search" className="sr-only">
              Search guides
            </label>
            <input
              id="guide-search"
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => updateFilters({ query: event.target.value })}
              aria-keyshortcuts="/"
              placeholder="Search by title, topic, tag, or section..."
              className="border-border bg-background placeholder:text-muted-foreground focus:border-primary h-10 w-full rounded-lg border pr-9 pl-9 text-sm transition-colors outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => updateFilters({ query: "" })}
                aria-label="Clear search"
                className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="border-border bg-muted text-muted-foreground pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] sm:inline"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={savedOnly ? "coral" : "outline"}
              size="sm"
              aria-pressed={savedOnly}
              onClick={() => updateFilters({ savedOnly: !savedOnly })}
            >
              <Bookmark aria-hidden="true" className="size-3.5" />
              Saved
              {hydrated && bookmarks.length > 0 && (
                <span className="rounded-sm bg-black/15 px-1.5 font-mono text-[10px]">
                  {bookmarks.length}
                </span>
              )}
            </Button>

            <label htmlFor="guide-sort" className="sr-only">
              Sort guides
            </label>
            <div className="relative">
              <SlidersHorizontal
                aria-hidden="true"
                className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2"
              />
              <select
                id="guide-sort"
                value={sort}
                onChange={(event) =>
                  updateFilters({ sort: event.target.value as SortOrder })
                }
                className="border-border bg-background text-foreground focus:border-primary h-8.5 appearance-none rounded-lg border pr-8 pl-8 font-mono text-xs font-semibold outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="border-border mt-4 flex flex-col gap-3 border-t border-dashed pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
              <Filter aria-hidden="true" className="size-3" />
              Pillar
            </span>
            <FilterTab
              active={pillar === "all"}
              onClick={() => updateFilters({ pillar: "all" })}
              label="All"
            />
            {PILLARS.map((item) => (
              <FilterTab
                key={item}
                active={pillar === item}
                onClick={() => updateFilters({ pillar: item })}
                label={pillarMeta[item].name}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-1 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
              Phase
            </span>
            <FilterTab
              active={phase === "all"}
              onClick={() => updateFilters({ phase: "all" })}
              label="All"
            />
            {PHASES.map((item) => (
              <FilterTab
                key={item}
                active={phase === item}
                onClick={() => updateFilters({ phase: item })}
                label={phaseMeta[item].name}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-muted-foreground font-mono text-xs font-semibold" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "GUIDE" : "GUIDES"}
          {hasFilters ? " MATCHING FILTERS" : " IN BINDERY INDEX"}
        </p>
        {hasFilters && (
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            <X aria-hidden="true" className="size-3.5" />
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((guide) => (
            <GuideCard
              key={guide.slug}
              guide={guide}
              matchedHeadings={getMatchedHeadings(
                headingsBySlug[guide.slug] ?? [],
                query,
              )}
            />
          ))}
        </div>
      ) : (
        <div className="border-border bg-card mt-4 rounded-xl border border-dashed px-6 py-16 text-center">
          <Search
            aria-hidden="true"
            className="text-muted-foreground mx-auto size-8"
          />
          <h2 className="mt-4 font-display text-xl font-extrabold">
            No guides match that combination
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm">
            Try a broader search, clear the phase filter, or browse the complete index.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={resetFilters}
            className="mt-5"
          >
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterTab({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
