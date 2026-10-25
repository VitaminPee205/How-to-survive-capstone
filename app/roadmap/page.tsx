import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flag, Map } from "lucide-react";

import { PhaseIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { phaseMeta, phases } from "@/content/phases";
import { getGuidesByPhase } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Phase Roadmap",
  description:
    "A phase-by-phase capstone roadmap: plan, build, document, defend. See what to do, what to avoid, and which guide to read next.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <Map aria-hidden="true" className="size-3" />
          The roadmap
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Plan → Build → Document → Defend
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Four phases, four different failure modes. Use this page to figure out what
          matters this week, then read the guide for that phase.
        </p>
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-8 rounded-2xl border p-5 text-sm leading-relaxed sm:p-6">
        <p className="text-foreground flex items-center gap-2 font-medium">
          <Map aria-hidden="true" className="text-primary size-4" />
          How to use this roadmap
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Pick the phase that matches your current week.</li>
          <li>Read the first guide for that phase, then do one thing from it.</li>
          <li>Phases overlap in real projects. A phase is a lens, not a gate.</li>
        </ul>
      </div>

      <div className="before:bg-border relative mt-12 space-y-8 before:absolute before:top-4 before:bottom-8 before:left-4 before:w-px sm:before:left-6">
        {phases.map((phase) => {
          const guides = getGuidesByPhase(phase.id);

          return (
            <section
              key={phase.id}
              id={`phase-${phase.id}`}
              className="relative scroll-mt-24 pl-12 sm:pl-20"
              aria-labelledby={`phase-${phase.id}-heading`}
            >
              <span
                className={cn(
                  "bg-background absolute top-4 left-0 flex size-8 items-center justify-center rounded-full border text-xs font-semibold sm:size-12 sm:text-sm",
                  phase.id === "plan" && "border-phase-plan/30 text-phase-plan",
                  phase.id === "build" && "border-phase-build/30 text-phase-build",
                  phase.id === "document" &&
                    "border-phase-document/30 text-phase-document",
                  phase.id === "defend" && "border-phase-defend/30 text-phase-defend",
                )}
              >
                0{phase.order}
              </span>

              <div className="border-border bg-card rounded-3xl border p-5 shadow-sm sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <PhaseIcon
                        phase={phase.id}
                        className={cn(
                          "size-4",
                          phase.id === "plan" && "text-phase-plan",
                          phase.id === "build" && "text-phase-build",
                          phase.id === "document" && "text-phase-document",
                          phase.id === "defend" && "text-phase-defend",
                        )}
                      />
                      <h2
                        id={`phase-${phase.id}-heading`}
                        className="font-serif text-2xl font-semibold sm:text-3xl"
                      >
                        {phase.name}
                      </h2>
                    </div>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                      {phase.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-muted-foreground mt-4 max-w-2xl text-sm leading-relaxed">
                  {phase.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="border-border bg-background/60 rounded-2xl border p-4">
                    <h3 className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
                      You are here if...
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {phase.youAreHere.map((item) => (
                        <li
                          key={item}
                          className="text-foreground/85 flex items-start gap-2 text-sm leading-relaxed"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="text-primary mt-0.5 size-3.5 shrink-0"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-border bg-muted/40 rounded-2xl border p-4">
                    <h3 className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase">
                      <Flag aria-hidden="true" className="size-3" />
                      Milestone
                    </h3>
                    <p className="text-foreground/85 mt-3 text-sm leading-relaxed">
                      {phase.milestone}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
                    Guides for this phase
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {guides.map((guide) => (
                      <Link
                        key={guide.slug}
                        href={`/guides/${guide.slug}`}
                        className="group border-border bg-background/60 hover:border-primary/30 hover:bg-muted/40 flex items-start justify-between gap-3 rounded-xl border p-3 transition-colors"
                      >
                        <span className="min-w-0">
                          <span className="group-hover:text-primary block text-sm leading-snug font-medium">
                            {guide.title}
                          </span>
                          <span className="text-muted-foreground mt-0.5 block text-[11px]">
                            {guide.readingTime} min read
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="text-muted-foreground mt-0.5 size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                <p className="text-muted-foreground border-border mt-6 border-t pt-4 text-xs">
                  {phaseMeta[phase.id].youAreHere.length} signals you are here
                </p>
              </div>
            </section>
          );
        })}
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-12 rounded-2xl border p-5 text-sm leading-relaxed">
        <p>
          <span className="text-foreground font-medium">Reality check:</span> most teams
          are in two phases at once by the final month — fixing features while writing
          chapters and rehearsing the demo. Protect time for the phase you keep
          postponing.
        </p>
      </div>
    </div>
  );
}
