"use client";

import { useMemo, useState } from "react";
import { Bookmark, Filter, Search, SlidersHorizontal, X } from "lucide-react";

import { GuideCard } from "@/components/guide-card";
import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { pillarMeta } from "@/content/pillars";
import { phaseMeta } from "@/content/phases";
import { PILLARS, PHASES, type GuideSummary, type Phase, type Pillar } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortOrder = "recommended" | "newest" | "title";

function matchesQuery(guide: GuideSummary, query: string) {
  if (!query) return true;
  const haystack = [guide.title, guide.description, ...guide.tags]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function GuideBrowser({ guides }: { guides: GuideSummary[] }) {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<Pillar | "all">("all");
  const [phase, setPhase] = useState<Phase | "all">("all");
  const [sort, setSort] = useState<SortOrder>("recommended");
  const [savedOnly, setSavedOnly] = useState(false);
  const { bookmarks, hydrated } = useBookmarks();

  const filtered = useMemo(() => {
    const list = guides.filter((guide) => {
      if (!matchesQuery(guide, query.trim())) return false;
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
  }, [bookmarks, guides, phase, pillar, query, savedOnly, sort]);

  const hasFilters = query.length > 0 || pillar !== "all" || phase !== "all" || savedOnly;

  function resetFilters() {
    setQuery("");
    setPillar("all");
    setPhase("all");
    setSavedOnly(false);
    setSort("recommended");
  }

  return (
    <div>
      <div className="border-border bg-card rounded-2xl border p-4 shadow-sm sm:p-5">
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
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, topic, or tag..."
              className="border-border bg-background placeholder:text-muted-foreground focus:border-primary/50 h-10 w-full rounded-full border pr-9 pl-9 text-sm transition-colors outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1"
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={savedOnly ? "default" : "outline"}
              size="sm"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((current) => !current)}
              className="rounded-full"
            >
              <Bookmark aria-hidden="true" className="size-3.5" />
              Saved
              {hydrated && bookmarks.length > 0 && (
                <span className="bg-background/20 rounded-full px-1.5 text-[10px]">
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
                onChange={(event) => setSort(event.target.value as SortOrder)}
                className="border-border bg-background text-foreground focus:border-primary/50 h-8 appearance-none rounded-full border pr-8 pl-8 text-xs outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest</option>
                <option value="title">Title A–Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="border-border mt-4 flex flex-col gap-3 border-t pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-1 inline-flex items-center gap-1 text-[10px] font-medium tracking-[0.12em] uppercase">
              <Filter aria-hidden="true" className="size-3" />
              Pillar
            </span>
            <FilterPill
              active={pillar === "all"}
              onClick={() => setPillar("all")}
              label="All"
            />
            {PILLARS.map((item) => (
              <FilterPill
                key={item}
                active={pillar === item}
                onClick={() => setPillar(item)}
                label={pillarMeta[item].name}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-muted-foreground mr-1 text-[10px] font-medium tracking-[0.12em] uppercase">
              Phase
            </span>
            <FilterPill
              active={phase === "all"}
              onClick={() => setPhase("all")}
              label="All"
            />
            {PHASES.map((item) => (
              <FilterPill
                key={item}
                active={phase === item}
                onClick={() => setPhase(item)}
                label={phaseMeta[item].name}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "guide" : "guides"}
          {hasFilters ? " match your filters" : ""}
        </p>
        {hasFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="rounded-full"
          >
            <X aria-hidden="true" className="size-3.5" />
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="border-border bg-card/50 mt-4 rounded-2xl border border-dashed px-6 py-16 text-center">
          <Search
            aria-hidden="true"
            className="text-muted-foreground/60 mx-auto size-8"
          />
          <h2 className="mt-4 font-serif text-xl font-semibold">
            No guides match that combination
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm">
            Try a broader search, clear the phase filter, or browse all guides.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={resetFilters}
            className="mt-5 rounded-full"
          >
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterPill({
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
        "rounded-full border px-3 py-1 text-xs transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
