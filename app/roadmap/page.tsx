import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Layers } from "lucide-react";

import { InteractiveRoadmap } from "@/components/roadmap/interactive-roadmap";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Interactive Capstone Roadmap",
  description:
    "An interactive roadmap covering two defenses in the 1st semester (Title & Proposal Defense), Final Defense in the 2nd semester, and the Research Festival.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground font-semibold" aria-current="page">
            Interactive Roadmap
          </li>
        </ol>
      </nav>

      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          The Capstone Roadmap
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Focus on one defense gate at a time: Title and Proposal Defense in your first
          term, then build, STD verification, Final Defense, and the Research Festival.
        </p>
      </div>

      <InteractiveRoadmap />

      <div className="border-t-primary border-border bg-card mt-14 grid gap-4 border border-t-4 p-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h2 className="font-display text-xl font-extrabold">
            Ready to inspect the actual documents?
          </h2>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            Download the five RAMSTONE PDF specimens or check ISO/IEEE review gates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
          <Button asChild variant="outline" size="sm">
            <Link href="/templates">
              <FileText aria-hidden="true" className="size-3.5" />
              Download Templates
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/standards">
              <Layers aria-hidden="true" className="size-3.5" />
              Browse Standards
              <ArrowRight aria-hidden="true" className="size-3" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
