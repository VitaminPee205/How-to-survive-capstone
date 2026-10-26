"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import Fuse from "fuse.js";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Search,
  Users,
  Workflow,
} from "lucide-react";

import { phaseMeta } from "@/content/phases";
import { useSchool } from "@/hooks/use-school";
import type { SearchEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const quickLinks = [
  {
    href: "/roadmap",
    label: "Phase roadmap",
    description: "Find out what to do next",
    icon: FileText,
  },
  {
    href: "/diagrams",
    label: "Diagram reference",
    description: "Use case and class diagram notation, steps, and samples",
    icon: Workflow,
  },
  {
    href: "/scc",
    label: "SCC IT edition",
    description: "SCC SRS, use cases, and the timeline filter",
    icon: GraduationCap,
  },
  {
    href: "/standards",
    label: "Standards track",
    description: "SRS, SDD, STD, SPMP, and traceability",
    icon: FileText,
  },
  {
    href: "/roles",
    label: "Role playbooks",
    description: "Project manager, developer, and QA",
    icon: Users,
  },
  {
    href: "/templates",
    label: "Templates",
    description: "Proposal, charter, test plan, deck outline",
    icon: BookOpen,
  },
];

export function SearchDialog({ entries }: { entries: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { school } = useSchool();
  const showScc = school?.edition === "scc";
  const visibleEntries = useMemo(
    () => (showScc ? entries : entries.filter((entry) => entry.kind !== "scc")),
    [entries, showScc],
  );
  const visibleQuickLinks = showScc
    ? quickLinks
    : quickLinks.filter((link) => link.href !== "/scc");

  const fuse = useMemo(
    () =>
      new Fuse(visibleEntries, {
        keys: [
          { name: "title", weight: 3 },
          { name: "description", weight: 1.5 },
          { name: "tags", weight: 1.2 },
          { name: "headings", weight: 1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [visibleEntries],
  );

  const results = useMemo(() => {
    if (query.trim().length < 2) return visibleEntries.slice(0, 5);
    return fuse.search(query.trim(), { limit: 8 }).map((result) => result.item);
  }, [visibleEntries, fuse, query]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setQuery("");
  }

  function go(href: string) {
    handleOpenChange(false);
    router.push(href);
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Search the site"
          aria-keyshortcuts="Control+K Meta+K"
          className="border-border bg-card/60 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring focus-visible:ring-offset-background inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <Search aria-hidden="true" className="size-4" />
          <span className="hidden lg:inline">Search the site</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="bg-foreground/25 fixed inset-0 z-50 backdrop-blur-sm" />
        <Dialog.Content className="border-border bg-card fixed top-[10vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border shadow-2xl focus:outline-none">
          <Dialog.Title className="sr-only">Search the site</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search capstone guides, standards documents, role playbooks
            {showScc ? ", the SCC IT edition" : ""}, and templates.
          </Dialog.Description>

          <Command shouldFilter={false} label="Search the site" className="w-full">
            <div className="border-border flex items-center gap-2 border-b px-4">
              <Search
                aria-hidden="true"
                className="text-muted-foreground size-4 shrink-0"
              />
              <Command.Input
                autoFocus
                aria-label={
                  showScc
                    ? "Search guides, standards, SCC, and roles"
                    : "Search guides, standards, and roles"
                }
                value={query}
                onValueChange={setQuery}
                placeholder={
                  showScc
                    ? "Search guides, standards, SCC, and roles..."
                    : "Search guides, standards, and roles..."
                }
                className="text-foreground placeholder:text-muted-foreground h-14 w-full bg-transparent text-sm outline-none"
              />
              <kbd className="border-border bg-muted text-muted-foreground hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                esc
              </kbd>
            </div>

            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
              <Command.Empty className="text-muted-foreground px-4 py-10 text-center text-sm">
                No pages found. Try “SRS”, “scope”, or “QA”.
              </Command.Empty>

              {query.trim().length < 2 && (
                <Command.Group
                  heading="Quick links"
                  className="[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:uppercase"
                >
                  {visibleQuickLinks.map((link) => (
                    <Command.Item
                      key={link.href}
                      value={`quick-${link.href}`}
                      onSelect={() => go(link.href)}
                      className="data-[selected=true]:bg-muted flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-sm outline-none"
                    >
                      <link.icon
                        aria-hidden="true"
                        className="text-muted-foreground size-4"
                      />
                      <span className="flex-1">
                        <span className="block font-medium">{link.label}</span>
                        <span className="text-muted-foreground block text-xs">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="text-muted-foreground size-3.5"
                      />
                    </Command.Item>
                  ))}
                </Command.Group>
              )}

              <Command.Group
                heading={query.trim().length < 2 ? "Pages" : "Results"}
                className="[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:uppercase"
              >
                {results.map((entry) => (
                  <Command.Item
                    key={`${entry.kind}-${entry.slug}`}
                    value={`${entry.kind}-${entry.slug}`}
                    onSelect={() => go(entry.href)}
                    className="data-[selected=true]:bg-muted flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5 text-sm outline-none"
                  >
                    <span
                      className={cn(
                        "mt-1.5 size-2 shrink-0 rounded-full",
                        entry.kind === "guide" &&
                          entry.phase === "plan" &&
                          "bg-phase-plan",
                        entry.kind === "guide" &&
                          entry.phase === "build" &&
                          "bg-phase-build",
                        entry.kind === "guide" &&
                          entry.phase === "document" &&
                          "bg-phase-document",
                        entry.kind === "guide" &&
                          entry.phase === "defend" &&
                          "bg-phase-defend",
                        entry.kind === "standard" && "bg-primary",
                        entry.kind === "role" && "bg-muted-foreground",
                        entry.kind === "diagram" && "bg-primary/60",
                        entry.kind === "scc" && "bg-phase-document",
                      )}
                    />
                    <span className="flex-1">
                      <span className="block leading-snug font-medium">
                        {entry.title}
                      </span>
                      <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
                        {entry.kind === "guide" && entry.phase
                          ? `${phaseMeta[entry.phase].name} · `
                          : entry.kind === "standard"
                            ? "Standard · "
                            : entry.kind === "role"
                              ? "Role · "
                              : entry.kind === "diagram"
                                ? "Diagram · "
                                : "SCC · "}
                        {entry.description}
                      </span>
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>

            <div className="border-border text-muted-foreground flex items-center justify-between border-t px-4 py-2.5 text-[11px]">
              <span>↑↓ navigate · ↵ open · esc close</span>
              <span className="hidden sm:inline">{visibleEntries.length} pages</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
