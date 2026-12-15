"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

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
    title: "Open the document set",
    body: "See the five RAMSTONE PDF examples.",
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

export function SchoolHero({ guideCount }: { guideCount: number }) {
  const { school } = useSchool();
  const isScc = school?.edition === "scc";
  const steps = isScc ? sccSteps : generalSteps;

  return (
    <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-20">
      <div>
        <SchoolWelcomeBadge />

        <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.06] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          Survive capstone.
          <br />
          <span className="text-primary italic">Actually enjoy it.</span>
        </h1>

        <p className="text-muted-foreground mt-4 max-w-lg text-base leading-relaxed sm:text-lg">
          {isScc
            ? "The SRS structure, timeline, and RAMSTONE specimens your SCC panel expects — paired with practical build and defense guides."
            : "Scope a real problem, build the smallest proof that works, document the evidence, and walk into your defense prepared."}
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
      </div>

      <div className="mx-auto w-full max-w-md lg:mx-0">
        <div className="border-border bg-card rounded-2xl border p-4 sm:p-5">
          <h2 className="font-serif text-lg font-semibold">Where to start</h2>

          <ol className="divide-border/70 mt-2 divide-y">
            {steps.map((step, index) => (
              <li key={step.href}>
                <Link
                  href={step.href}
                  className="group hover:text-primary flex items-center gap-3 py-3 transition-colors"
                >
                  <span className="border-border bg-muted/60 text-primary flex size-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold">
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{step.title}</span>
                    <span className="text-muted-foreground block text-xs">
                      {step.body}
                    </span>
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
