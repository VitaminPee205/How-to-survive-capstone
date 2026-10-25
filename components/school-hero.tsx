"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, Target } from "lucide-react";

import { SchoolWelcomeBadge } from "@/components/school-welcome-badge";
import { Button } from "@/components/ui/button";
import { useSchool } from "@/hooks/use-school";

const generalSteps = [
  {
    href: "/roadmap",
    title: "Pick your phase",
    body: "Find the phase that matches your week.",
  },
  {
    href: "/guides",
    title: "Read one guide",
    body: "Start with the essentials, not the whole site.",
  },
  {
    href: "/templates",
    title: "Grab a template",
    body: "Start with the proposal or team charter.",
  },
];

const sccSteps = [
  {
    href: "/scc",
    title: "Open the SCC edition",
    body: "Start with the SCC-specific requirements and timeline.",
  },
  {
    href: "/scc/srs",
    title: "Read the SCC SRS",
    body: "Use the document skeleton your panel expects.",
  },
  {
    href: "/scc/timeline",
    title: "Check the SCC timeline",
    body: "See what is due in your term.",
  },
];

export function SchoolHero({
  guideCount,
  phaseCount,
  templateCount,
}: {
  guideCount: number;
  phaseCount: number;
  templateCount: number;
}) {
  const { school } = useSchool();
  const isScc = school?.edition === "scc";
  const steps = isScc ? sccSteps : generalSteps;

  return (
    <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
      <div>
        <SchoolWelcomeBadge />

        <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Survive capstone.
          <br />
          <span className="text-primary italic">Actually enjoy it.</span>
        </h1>

        <p className="text-muted-foreground mt-5 max-w-xl text-lg leading-relaxed">
          {isScc
            ? "The SCC IT edition: the SRS, use cases, timeline, and document set your panel expects — plus the general guides for the build, testing, and defense."
            : "A school-agnostic path from problem to defense: scope the work, build the smallest thing that proves the point, document the evidence, and rehearse the demo. Adapt the templates to your school's handbook."}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Button asChild size="lg" className="rounded-full">
            <Link href={isScc ? "/scc" : "/roadmap"}>
              {isScc ? "Open the SCC edition" : "Find your phase"}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Link
            href="/guides"
            className="text-primary text-sm font-medium hover:underline"
          >
            Browse all {guideCount} guides
          </Link>
        </div>

        <dl className="border-border mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-5">
          <div>
            <dt className="text-muted-foreground text-[10px] font-medium tracking-[0.14em] uppercase">
              Guides
            </dt>
            <dd className="mt-1 font-serif text-2xl font-semibold">{guideCount}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-[10px] font-medium tracking-[0.14em] uppercase">
              Phases
            </dt>
            <dd className="mt-1 font-serif text-2xl font-semibold">{phaseCount}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground text-[10px] font-medium tracking-[0.14em] uppercase">
              Templates
            </dt>
            <dd className="mt-1 font-serif text-2xl font-semibold">{templateCount}</dd>
          </div>
        </dl>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:mx-0">
        <div
          aria-hidden="true"
          className="bg-primary/5 absolute -inset-4 -z-10 rounded-[2rem] blur-2xl"
        />
        <div className="border-border bg-card rounded-3xl border p-5 shadow-xl sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Start here
            </p>
            <span className="border-border bg-background text-muted-foreground rounded-full border px-2 py-0.5 text-[10px]">
              3 steps
            </span>
          </div>

          <ol className="mt-4 space-y-1">
            {steps.map((step, index) => (
              <li key={step.href}>
                <Link
                  href={step.href}
                  className="group hover:bg-muted/60 flex items-start gap-3 rounded-xl px-2 py-3 transition-colors"
                >
                  <span className="border-border bg-background text-primary flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-semibold">
                    0{index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{step.title}</span>
                    <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
                      {step.body}
                    </span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className="text-muted-foreground mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ol>

          <div className="border-border bg-muted/50 text-muted-foreground mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed">
            <Target
              aria-hidden="true"
              className="text-primary mt-0.5 size-3.5 shrink-0"
            />
            The last week is for rehearsal, not features. Plan backwards from the defense
            date.
          </div>
        </div>
      </div>
    </div>
  );
}
