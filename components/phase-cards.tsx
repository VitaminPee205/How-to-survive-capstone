"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { phaseMeta } from "@/content/phases";
import type { Phase } from "@/lib/types";
import { cn } from "@/lib/utils";

const phaseOrder: Phase[] = ["plan", "build", "document", "defend"];

const phaseCardstock: Record<
  Phase,
  { tab: string; topBorder: string; gate: string }
> = {
  plan: {
    tab: "bg-primary text-primary-foreground border-primary",
    topBorder: "border-t-primary",
    gate: "MOA & Title Defense",
  },
  build: {
    tab: "bg-phase-build text-white border-phase-build dark:text-slate-950",
    topBorder: "border-t-phase-build",
    gate: "MVP & Sprint PRs",
  },
  document: {
    tab: "bg-phase-document text-white border-phase-document dark:text-slate-950",
    topBorder: "border-t-phase-document",
    gate: "SRS, SDD, SPMP & STD",
  },
  defend: {
    tab: "bg-coral text-coral-foreground border-coral",
    topBorder: "border-t-coral",
    gate: "Demo & Oral Defense",
  },
};

export function PhaseCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {phaseOrder.map((phaseId) => {
        const meta = phaseMeta[phaseId];
        const stock = phaseCardstock[phaseId];

        return (
          <Link
            key={phaseId}
            href={`/roadmap#phase-${phaseId}`}
            className="group focus-visible:ring-ring focus-visible:ring-offset-background relative flex flex-col focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {/* Protruding cardstock divider tab */}
            <div
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-t-md border border-b-0 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.08em] uppercase",
                stock.tab,
              )}
            >
              <span>0{meta.order}</span>
              <span>{meta.name}</span>
            </div>

            <div
              className={cn(
                "bindery-tab-slide border-border bg-card group-hover:border-foreground flex flex-1 flex-col justify-between border border-t-4 p-5 group-hover:-translate-y-0.5",
                stock.topBorder,
              )}
            >
              <div>
                <h3 className="group-hover:text-primary font-display text-xl font-extrabold tracking-tight transition-colors">
                  {meta.name}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {meta.tagline}
                </p>
              </div>

              <div className="border-border text-muted-foreground mt-5 flex items-center justify-between border-t border-dashed pt-3 font-mono text-[11px] font-semibold">
                <span>{stock.gate}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="text-primary size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
