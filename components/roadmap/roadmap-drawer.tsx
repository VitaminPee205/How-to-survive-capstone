"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Flag,
  Layers,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import type { RoadmapNodeData } from "@/content/roadmap-data";
import { cn } from "@/lib/utils";

interface RoadmapDrawerProps {
  node: RoadmapNodeData | null;
  onClose: () => void;
  status: "completed" | "in-progress" | "pending";
  onStatusChange: (
    id: string,
    newStatus: "completed" | "in-progress" | "pending",
  ) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklist: (itemId: string) => void;
  onNavigateNode?: (direction: "prev" | "next") => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function RoadmapDrawer({
  node,
  onClose,
  status,
  onStatusChange,
  checkedItems,
  onToggleChecklist,
  onNavigateNode,
  hasPrev,
  hasNext,
}: RoadmapDrawerProps) {
  // Handle escape key to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (node) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [node, onClose]);

  if (!node) return null;

  const role = roleBySlug[node.role];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="animate-in fade-in fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Surface */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="bg-card border-border animate-in slide-in-from-right relative z-10 flex h-full w-full max-w-xl flex-col border-l shadow-2xl duration-300"
      >
        {/* Drawer Header */}
        <div className="border-border flex items-center justify-between border-b p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "font-mono text-xs uppercase",
                node.semester === 1 &&
                  "border-blue-500/40 bg-blue-500/5 text-blue-700 dark:text-blue-300",
                node.semester === 2 &&
                  "border-emerald-500/40 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300",
                node.semester === "festival" &&
                  "border-purple-500/40 bg-purple-500/5 text-purple-700 dark:text-purple-300",
              )}
            >
              {node.stageLabel}
            </Badge>

            {node.isFestival ? (
              <Badge
                variant="outline"
                className="gap-1 border-purple-500/40 bg-purple-500/15 font-mono text-xs font-bold text-purple-700 dark:text-purple-300"
              >
                <Trophy className="size-3 text-amber-500" />
                {node.gateLabel ?? "Research Festival"}
              </Badge>
            ) : node.isDefense ? (
              <Badge
                variant="outline"
                className="gap-1 border-amber-500/40 bg-amber-500/15 font-mono text-xs font-bold text-amber-700 dark:text-amber-300"
              >
                <Flag className="size-3" />
                {node.gateLabel ?? `Defense ${node.defenseNumber}`}
              </Badge>
            ) : null}

            <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
              <RoleIcon role={node.role} className="size-3.5" />
              {role.name}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer rounded-full p-2 transition-colors"
            aria-label="Close drawer"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {/* Title & Subtitle */}
          <div>
            <h2
              id="drawer-title"
              className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {node.title}
            </h2>
            <p className="text-primary mt-1 text-sm font-medium">{node.subtitle}</p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {node.description}
            </p>
          </div>

          {/* Interactive Status Switcher (roadmap.sh style) */}
          <div className="border-border bg-muted/30 rounded-2xl border p-4">
            <label className="text-muted-foreground block text-[10px] font-semibold tracking-wider uppercase">
              Your Milestone Status
            </label>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onStatusChange(node.id, "completed")}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all",
                  status === "completed"
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 shadow-xs dark:text-emerald-300"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <CheckCircle2 className="size-3.5" />
                Done
              </button>
              <button
                type="button"
                onClick={() => onStatusChange(node.id, "in-progress")}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all",
                  status === "in-progress"
                    ? "border-blue-500/50 bg-blue-500/15 text-blue-700 shadow-xs dark:text-blue-300"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Clock className="size-3.5" />
                In Progress
              </button>
              <button
                type="button"
                onClick={() => onStatusChange(node.id, "pending")}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all",
                  status === "pending"
                    ? "border-slate-500/50 bg-slate-500/15 text-slate-700 shadow-xs dark:text-slate-300"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                Pending
              </button>
            </div>
          </div>

          {/* Interactive Checklist */}
          <div>
            <h3 className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
              Defense Checklist (
              {node.checklist.filter((item) => checkedItems[item.id]).length}/
              {node.checklist.length})
            </h3>
            <div className="mt-2.5 space-y-2">
              {node.checklist.map((item) => {
                const isChecked = Boolean(checkedItems[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleChecklist(item.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all",
                      isChecked
                        ? "text-foreground border-emerald-500/30 bg-emerald-500/5"
                        : "border-border bg-card hover:bg-muted/40 text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-sm border transition-colors",
                        isChecked
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-muted-foreground/50 bg-transparent",
                      )}
                    >
                      {isChecked && <CheckCircle2 className="size-3.5 stroke-[3]" />}
                    </span>
                    <span
                      className={cn(
                        "text-xs leading-relaxed",
                        isChecked && "line-through opacity-85",
                      )}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Why It Matters */}
          <div className="border-primary/20 bg-primary/5 rounded-2xl border p-4">
            <h4 className="text-primary flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="size-3.5" />
              Why It Matters for Defense
            </h4>
            <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
              {node.whyItMatters}
            </p>
          </div>

          {/* Panel Trap to Avoid */}
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
              <AlertTriangle className="size-3.5" />
              Critical Panel Trap to Avoid
            </h4>
            <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
              {node.panelTrap}
            </p>
          </div>

          {/* Deliverables */}
          <div>
            <h3 className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
              Physical Deliverables
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {node.deliverables.map((del, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs font-normal">
                  {del}
                </Badge>
              ))}
            </div>
          </div>

          {/* Recommended Guides */}
          {node.guides.length > 0 && (
            <div>
              <h3 className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Recommended Guides
              </h3>
              <div className="mt-2.5 space-y-2">
                {node.guides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="group border-border bg-card hover:border-primary/40 hover:bg-muted/40 flex items-center justify-between rounded-xl border p-3 transition-colors"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <BookOpen className="text-primary size-4 shrink-0" />
                      <div className="min-w-0">
                        <span className="text-foreground group-hover:text-primary block truncate text-xs font-medium transition-colors">
                          {guide.title}
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          {guide.readingTime} min read
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="text-muted-foreground group-hover:text-primary size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Standards & Templates */}
          {(node.standards || node.templates) && (
            <div>
              <h3 className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                Standards &amp; Templates
              </h3>
              <div className="mt-2.5 space-y-2">
                {node.standards?.map((std) => (
                  <Link
                    key={std.slug}
                    href={`/standards/${std.slug}`}
                    className="group border-border bg-card hover:border-primary/40 hover:bg-muted/40 flex items-center justify-between rounded-xl border p-3 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Layers className="text-primary size-4 shrink-0" />
                      <div>
                        <span className="text-foreground group-hover:text-primary block text-xs font-medium">
                          {std.code} — {std.name}
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          Official Standard Specification
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="text-muted-foreground group-hover:text-primary size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}

                {node.templates?.map((tmpl) => (
                  <a
                    key={tmpl.slug}
                    href={tmpl.file}
                    download
                    className="group border-border bg-card hover:border-primary/40 hover:bg-muted/40 flex items-center justify-between rounded-xl border p-3 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Download className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <span className="text-foreground group-hover:text-primary block text-xs font-medium">
                          {tmpl.title}
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          Download Reference PDF
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="text-muted-foreground size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Navigation */}
        <div className="border-border bg-muted/20 flex items-center justify-between border-t p-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigateNode?.("prev")}
            disabled={!hasPrev}
            className="cursor-pointer gap-1 rounded-full text-xs"
          >
            <ArrowLeft className="size-3.5" />
            Previous
          </Button>

          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => onNavigateNode?.("next")}
            disabled={!hasNext}
            className="cursor-pointer gap-1 rounded-full text-xs"
          >
            Next Milestone
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
