"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PhaseIcon } from "@/components/content-icons";
import { phaseMeta } from "@/content/phases";
import type { Phase } from "@/lib/types";
import { cn } from "@/lib/utils";

const phaseOrder: Phase[] = ["plan", "build", "document", "defend"];

export function PhaseCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {phaseOrder.map((phaseId) => {
        const meta = phaseMeta[phaseId];

        return (
          <Link
            key={phaseId}
            href={`/roadmap#phase-${phaseId}`}
            className="group border-border bg-card hover:border-primary/30 focus-visible:ring-ring focus-visible:ring-offset-background relative flex flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <div
              className={cn(
                "absolute inset-x-0 top-0 h-0.5",
                phaseId === "plan" && "bg-phase-plan",
                phaseId === "build" && "bg-phase-build",
                phaseId === "document" && "bg-phase-document",
                phaseId === "defend" && "bg-phase-defend",
              )}
            />
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl border",
                  phaseId === "plan" &&
                    "border-phase-plan/25 bg-phase-plan/10 text-phase-plan",
                  phaseId === "build" &&
                    "border-phase-build/25 bg-phase-build/10 text-phase-build",
                  phaseId === "document" &&
                    "border-phase-document/25 bg-phase-document/10 text-phase-document",
                  phaseId === "defend" &&
                    "border-phase-defend/25 bg-phase-defend/10 text-phase-defend",
                )}
              >
                <PhaseIcon phase={phaseId} className="size-4" />
              </span>
              <span className="text-muted-foreground text-[10px] font-medium tracking-[0.16em] uppercase">
                0{meta.order}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-xl font-semibold">{meta.name}</h3>
            <p className="text-muted-foreground mt-1.5 flex-1 text-sm leading-relaxed">
              {meta.tagline}
            </p>

            <div className="text-muted-foreground mt-5 flex items-center justify-between text-xs">
              <span>Explore the phase</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
