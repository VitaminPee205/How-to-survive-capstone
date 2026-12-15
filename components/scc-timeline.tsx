"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Download,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import type { Phase, RoleId } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface SccTimelineGuide {
  slug: string;
  title: string;
}

export interface SccTimelineTemplate {
  slug: string;
  title: string;
  file: string;
}

export interface SccTimelineMilestoneView {
  id: string;
  term: 1 | 2;
  termLabel: string;
  termFilterLabel: string;
  timing: string;
  title: string;
  phase: Phase;
  focus: string;
  deliverables: string[];
  documents: string[];
  guides: SccTimelineGuide[];
  templates: SccTimelineTemplate[];
  roleFocus: {
    pm: string;
    developer: string;
    qa: string;
  };
}

type TermFilter = "all" | 1 | 2;

export function SccTimeline({ milestones }: { milestones: SccTimelineMilestoneView[] }) {
  const [term, setTerm] = useState<TermFilter>("all");
  const [documentFilter, setDocumentFilter] = useState("all");

  const documents = useMemo(
    () =>
      Array.from(new Set(milestones.flatMap((milestone) => milestone.documents))).sort(),
    [milestones],
  );

  const terms = useMemo(() => {
    const labels = new Map<1 | 2, string>();
    for (const milestone of milestones) {
      if (!labels.has(milestone.term)) {
        labels.set(milestone.term, milestone.termFilterLabel);
      }
    }
    return Array.from(labels, ([value, label]) => ({ value, label })).sort(
      (a, b) => a.value - b.value,
    );
  }, [milestones]);

  const filtered = useMemo(
    () =>
      milestones.filter((milestone) => {
        if (term !== "all" && milestone.term !== term) return false;
        if (documentFilter !== "all" && !milestone.documents.includes(documentFilter)) {
          return false;
        }
        return true;
      }),
    [documentFilter, milestones, term],
  );

  const hasFilters = term !== "all" || documentFilter !== "all";

  function resetFilters() {
    setTerm("all");
    setDocumentFilter("all");
  }

  return (
    <div>
      <div className="border-border bg-card rounded-2xl border p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-muted-foreground flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
              <SlidersHorizontal aria-hidden="true" className="text-primary size-3.5" />
              Filter the timeline
            </p>
            <div
              role="group"
              aria-label="Filter by academic term"
              className="mt-2 flex flex-wrap gap-1.5"
            >
              <FilterButton
                active={term === "all"}
                label="All terms"
                onClick={() => setTerm("all")}
              />
              {terms.map((item) => (
                <FilterButton
                  key={item.value}
                  active={term === item.value}
                  label={item.label}
                  onClick={() => setTerm(item.value)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-2">
            <div>
              <label
                htmlFor="scc-document-filter"
                className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase"
              >
                Document
              </label>
              <select
                id="scc-document-filter"
                value={documentFilter}
                onChange={(event) => setDocumentFilter(event.target.value)}
                className="border-border bg-background text-foreground focus:border-primary/50 mt-1 block h-9 rounded-full border px-3 text-sm outline-none"
              >
                <option value="all">All documents</option>
                {documents.map((document) => (
                  <option key={document} value={document}>
                    {document}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="rounded-full"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </Button>
            )}
          </div>
        </div>

        <p className="text-muted-foreground mt-3 text-xs" aria-live="polite">
          Showing {filtered.length} of {milestones.length} milestones.
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 space-y-4">
          {filtered.map((milestone) => (
            <article
              key={milestone.id}
              data-milestone={milestone.id}
              data-term={milestone.term}
              aria-labelledby={`milestone-${milestone.id}`}
              className="border-border bg-card rounded-2xl border p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={milestone.phase}>
                    {phaseMeta[milestone.phase].name}
                  </Badge>
                  <span className="text-muted-foreground text-xs font-medium">
                    {milestone.termLabel} · {milestone.timing}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {milestone.documents.map((document) => (
                    <button
                      key={document}
                      type="button"
                      onClick={() =>
                        setDocumentFilter((current) =>
                          current === document ? "all" : document,
                        )
                      }
                      aria-pressed={documentFilter === document}
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors",
                        documentFilter === document
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {document}
                    </button>
                  ))}
                </div>
              </div>

              <h2
                id={`milestone-${milestone.id}`}
                className="mt-2.5 font-serif text-xl font-semibold sm:text-2xl"
              >
                {milestone.title}
              </h2>
              <p className="text-muted-foreground mt-1.5 max-w-3xl text-sm leading-relaxed">
                {milestone.focus}
              </p>

              <ul className="mt-3.5 grid gap-1.5 sm:grid-cols-2">
                {milestone.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="text-foreground/85 flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-primary mt-0.5 size-3.5 shrink-0"
                    />
                    {deliverable}
                  </li>
                ))}
              </ul>

              <details className="border-border/70 group mt-4 border-t pt-3">
                <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium transition-colors">
                  <span>
                    Role breakdown (PM, Dev, QA) &amp; {milestone.guides.length}{" "}
                    {milestone.guides.length === 1 ? "guide" : "guides"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-open:rotate-180"
                  />
                </summary>

                <div className="mt-3 space-y-4">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <RoleNote
                      role="project-manager"
                      label="PM"
                      text={milestone.roleFocus.pm}
                    />
                    <RoleNote
                      role="developer"
                      label="Developer"
                      text={milestone.roleFocus.developer}
                    />
                    <RoleNote role="qa" label="QA" text={milestone.roleFocus.qa} />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <h3 className="text-muted-foreground text-xs font-semibold">
                        Guides
                      </h3>
                      <ul className="mt-1.5 space-y-1">
                        {milestone.guides.map((guide) => (
                          <li key={guide.slug}>
                            <Link
                              href={`/guides/${guide.slug}`}
                              className="text-primary inline-flex items-center gap-1 text-xs font-medium hover:underline"
                            >
                              <span>{guide.title}</span>
                              <ArrowRight aria-hidden="true" className="size-3" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {milestone.templates.length > 0 && (
                      <div>
                        <h3 className="text-muted-foreground text-xs font-semibold">
                          PDF specimens
                        </h3>
                        <ul className="mt-1.5 space-y-1">
                          {milestone.templates.map((template) => (
                            <li key={template.slug}>
                              <a
                                href={template.file}
                                download
                                className="text-primary inline-flex items-center gap-1 text-xs font-medium hover:underline"
                              >
                                <Download aria-hidden="true" className="size-3" />
                                <span>{template.title}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      ) : (
        <div className="border-border bg-card/50 mt-6 rounded-2xl border border-dashed px-6 py-12 text-center">
          <p className="font-serif text-xl font-semibold">
            No milestones match those filters
          </p>
          <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm">
            Try the other academic term or choose “All documents” to see the full SCC IT
            timeline.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={resetFilters}
            className="mt-4 rounded-full"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterButton({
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

function RoleNote({ role, label, text }: { role: RoleId; label: string; text: string }) {
  return (
    <div className="border-border bg-background/60 rounded-lg border p-3">
      <p className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase">
        <RoleIcon role={role} className="size-3.5" />
        {label}
      </p>
      <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{text}</p>
    </div>
  );
}
