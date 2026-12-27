"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { SchoolWelcomeBadge } from "@/components/school-welcome-badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import { useSchool } from "@/hooks/use-school";
import type { Phase } from "@/lib/types";
import { cn } from "@/lib/utils";

const generalSteps = [
  {
    href: "/roadmap",
    code: "PLAN",
    title: "Pick your phase",
    body: "Match your current week to the right defense gate.",
  },
  {
    href: "/guides",
    code: "READ",
    title: "Read one guide",
    body: "Start with the essentials, not the whole site.",
  },
  {
    href: "/templates",
    code: "DOCS",
    title: "Open the document set",
    body: "Inspect all five RAMSTONE PDF specimens.",
  },
];

const sccSteps = [
  {
    href: "/scc",
    code: "SCC",
    title: "Open the SCC edition",
    body: "Start with the SCC-specific requirements and timeline.",
  },
  {
    href: "/scc/srs",
    code: "SRS",
    title: "Read the SCC SRS",
    body: "Use the document skeleton your panel expects.",
  },
  {
    href: "/scc/timeline",
    code: "TERM",
    title: "Check the SCC timeline",
    body: "See what is due in your academic term.",
  },
];

const spineTabs: {
  id: Phase;
  num: string;
  short: string;
  gateNote: string;
  tabBg: string;
}[] = [
  {
    id: "plan",
    num: "01",
    short: "PLAN",
    gateNote: "Client validation, MVP cut line, MOA & proposal sign-off.",
    tabBg: "bg-primary text-primary-foreground",
  },
  {
    id: "build",
    num: "02",
    short: "BUILD",
    gateNote: "Student-budget stack, Git branches, role ownership & core slices.",
    tabBg: "bg-coral text-coral-foreground",
  },
  {
    id: "document",
    num: "03",
    short: "DOCS",
    gateNote: "Synced SRS use cases, Roman-footer SDD, SPMP & STD test evidence.",
    tabBg: "bg-muted text-foreground",
  },
  {
    id: "defend",
    num: "04",
    short: "DEFEND",
    gateNote: "Rehearsed 5-minute demo, fallback video, and 30 panel Q&A frames.",
    tabBg: "bg-muted text-foreground",
  },
];

const specimenShelf = [
  { code: "MOA", meta: "Client Agreement · 8p PDF", hot: false },
  { code: "SRS", meta: "IEEE / Use Cases · 56p PDF", hot: true },
  { code: "SDD", meta: "Roman Footer · 117p PDF", hot: false },
  { code: "SPMP", meta: "PM Schedule · 61p PDF", hot: false },
  { code: "STD", meta: "QA Test Cases · 84p PDF", hot: true },
];

export function SchoolHero({ guideCount }: { guideCount: number }) {
  const { school } = useSchool();
  const isScc = school?.edition === "scc";
  const steps = isScc ? sccSteps : generalSteps;
  const [activePhase, setActivePhase] = useState<Phase>("plan");

  const activeTab = spineTabs.find((tab) => tab.id === activePhase) ?? spineTabs[0];

  return (
    <div className="border-border-strong bg-spine border-b-2">
      <div className="mx-auto grid w-full max-w-none grid-cols-1 lg:grid-cols-[76px_1fr]">
        {/* Left Bindery Spine with Cardstock Phase Tabs */}
        <aside
          aria-label="Capstone phase index tabs"
          className="bg-spine border-spine-border grid min-w-0 grid-cols-4 gap-1.5 border-b px-4 py-2.5 sm:px-6 lg:flex lg:flex-col lg:items-stretch lg:justify-center lg:gap-2.5 lg:border-r-2 lg:border-b-0 lg:py-6 lg:pr-0 lg:pl-2.5"
        >
          {spineTabs.map((tab) => {
            const isSelected = tab.id === activePhase;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePhase(tab.id)}
                aria-pressed={isSelected}
                className={cn(
                  "bindery-tab-slide focus-visible:ring-ring min-w-0 cursor-pointer border text-center font-mono text-[10px] font-bold tracking-[0.04em] focus-visible:ring-2 focus-visible:outline-none sm:text-[11px] lg:tracking-[0.08em]",
                  "rounded-md px-1.5 py-1.5 lg:rounded-l-lg lg:rounded-r-none lg:border-r-0 lg:px-2 lg:py-4 lg:[writing-mode:vertical-rl]",
                  isSelected
                    ? cn(tab.tabBg, "border-border-strong lg:translate-x-1")
                    : "border-spine-border bg-spine-elevated text-spine-muted hover:text-white",
                )}
              >
                <span>{tab.num}</span>
                <span className="hidden lg:inline"> · </span>
                <span className="lg:hidden"> </span>
                <span>{tab.short}</span>
              </button>
            );
          })}
        </aside>

        {/* Bond-Paper Spread */}
        <div className="bg-background text-foreground flex min-w-0 flex-col justify-between">
          {/* Top Ruled Bindery Seam Strip */}
          <div className="border-border bg-muted/65 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-6 lg:px-8">
            <SchoolWelcomeBadge />
            <Link
              href={`/roadmap#phase-${activeTab.id}`}
              className="text-primary inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline"
            >
              <span>
                {activeTab.num} {phaseMeta[activeTab.id].name}:
              </span>
              <span className="text-muted-foreground hidden font-sans font-normal sm:inline">
                {activeTab.gateNote}
              </span>
              <ArrowRight aria-hidden="true" className="size-3" />
            </Link>
          </div>

          {/* Two-Column Bindery Spread */}
          <div className="grid grid-cols-1 gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.18fr_0.88fr] lg:items-center lg:gap-10 lg:px-8 lg:py-12">
            <div>
              <h1 className="font-display text-4xl leading-[0.98] font-black tracking-[-0.032em] sm:text-5xl lg:text-[3.55rem]">
                Survive capstone.
                <br />
                <span className="text-primary">Defend with confidence.</span>
              </h1>

              <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
                {isScc
                  ? "The SRS structure, term timeline, and verified RAMSTONE specimens your SCC BSIT panel expects — kept calm and sharp for late-night reading sprints."
                  : "Scope a real client problem, build the smallest proof that works, wire your IEEE chapters together, and walk into defense prepared."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href={isScc ? "/scc" : "/roadmap"}>
                    {isScc ? "Open the SCC edition" : "Find your phase"}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/guides">Browse all {guideCount} guides</Link>
                </Button>
              </div>
            </div>

            {/* Cleared Reading Sheet: Start This Week */}
            <div className="border-border-strong bg-card rounded-xl border-2 p-5 sm:p-6">
              <div className="border-border-strong flex items-baseline justify-between gap-3 border-b-2 pb-3">
                <h2 className="font-display text-xl font-extrabold tracking-tight">
                  Start this week
                </h2>
                <span className="text-primary font-mono text-[11px] font-bold tracking-[0.06em] uppercase">
                  {isScc ? "SCC IT Track" : "Quick Route"}
                </span>
              </div>

              <ol className="divide-border divide-y divide-dashed">
                {steps.map((step, index) => (
                  <li key={step.href}>
                    <Link
                      href={step.href}
                      className="group flex items-center gap-3 py-3.5 transition-colors"
                    >
                      <span
                        className={cn(
                          " shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-bold",
                          index === 1
                            ? "bg-coral-wash text-accent-foreground"
                            : "bg-secondary text-secondary-foreground",
                        )}
                      >
                        {step.code}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="group-hover:text-primary block text-sm font-bold transition-colors">
                          {step.title}
                        </span>
                        <span className="text-muted-foreground block text-xs leading-relaxed">
                          {step.body}
                        </span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Shared-Baseline 5-Specimen RAMSTONE Folio Shelf */}
          <div className="border-border-strong bg-muted/75 border-t-2 px-4 py-5 sm:px-6 lg:px-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold tracking-[0.05em]">
              <span>RAMSTONE SPECIMEN FOLIO — REGISTERED LIFECYCLE BASELINE</span>
              <Link
                href="/templates"
                className="text-primary inline-flex items-center gap-1 hover:underline"
              >
                5 VERIFIED PDFS · 326 PAGES
                <ArrowRight aria-hidden="true" className="size-3" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {specimenShelf.map((spec) => (
                <Link
                  key={spec.code}
                  href="/templates"
                  className={cn(
                    "bindery-tab-slide border-border-strong/35 bg-card hover:border-foreground group flex min-h-22 flex-col justify-between border border-t-4 p-3 hover:-translate-y-0.5",
                    spec.hot ? "border-t-coral" : "border-t-primary",
                  )}
                >
                  <span className="group-hover:text-primary font-display text-xl font-black tracking-tight transition-colors">
                    {spec.code}
                  </span>
                  <span className="text-muted-foreground font-mono text-[11px] leading-snug">
                    {spec.meta}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
