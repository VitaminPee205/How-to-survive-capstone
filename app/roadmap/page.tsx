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
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground/80" aria-current="page">
            Interactive Roadmap
          </li>
        </ol>
      </nav>

      {/* Page Header */}
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          The Capstone Roadmap
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Focus on one defense gate at a time: Title and Proposal Defense in your first
          term, then build, STD testing, Final Defense, and the Research Festival.
        </p>
      </div>

      {/* Main Interactive Roadmap Component */}
      <InteractiveRoadmap />

      {/* Bottom Cross-links Banner */}
      <div className="border-border bg-muted/40 mt-14 grid gap-4 rounded-2xl border p-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h2 className="font-serif text-lg font-semibold">
            Ready to inspect the formal specifications?
          </h2>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            Download the real-world RAMSTONE PDF templates or study the ISO/IEC/IEEE
            document standards.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <Button asChild variant="outline" className="rounded-full text-xs">
            <Link href="/templates">
              <FileText aria-hidden="true" className="size-3.5" />
              Download Templates
            </Link>
          </Button>
          <Button asChild className="rounded-full text-xs">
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
