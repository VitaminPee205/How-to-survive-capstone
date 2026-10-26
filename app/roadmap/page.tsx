import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Flag, Layers, Map, Trophy } from "lucide-react";

import { InteractiveRoadmap } from "@/components/roadmap/interactive-roadmap";
import { Badge } from "@/components/ui/badge";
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
      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5 font-mono">
            <Flag aria-hidden="true" className="size-3 text-amber-500" />3 Major Defenses
            + Research Festival
          </Badge>
          <Badge variant="secondary" className="gap-1.5">
            <Trophy aria-hidden="true" className="size-3 text-amber-500" />
            roadmap.sh Architecture
          </Badge>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          The Capstone Roadmap
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          From your first concept to public exhibition: start with{" "}
          <strong className="text-foreground">two defenses in the 1st semester</strong>{" "}
          (Title Defense &amp; Proposal Defense), execute the build and verification for
          the{" "}
          <strong className="text-foreground">Final Defense in the 2nd semester</strong>,
          and showcase your work at the grand{" "}
          <strong className="text-foreground">Research Festival &amp; Expo</strong>.
        </p>
      </div>

      {/* Guide Callout Banner */}
      <div className="border-border bg-muted/40 text-muted-foreground mt-8 rounded-2xl border p-5 text-sm leading-relaxed sm:p-6">
        <div className="flex items-start gap-3">
          <span className="bg-primary/10 text-primary mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl">
            <Map aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-foreground font-semibold">
              How to navigate your defense roadmap:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs sm:text-sm">
              <li>
                <strong className="text-foreground">1st Semester Defenses:</strong> First
                pass{" "}
                <strong className="text-foreground">
                  Defense 1 (Title &amp; Concept)
                </strong>
                , then baseline your SRS, SDD, and SPMP for{" "}
                <strong className="text-foreground">Defense 2 (Proposal Defense)</strong>.
              </li>
              <li>
                <strong className="text-foreground">2nd Semester Final Defense:</strong>{" "}
                Build the software, generate STD test evidence, and defend the live system
                at <strong className="text-foreground">Defense 3 (Final Defense)</strong>.
              </li>
              <li>
                <strong className="text-foreground">Post-Defense Culmination:</strong>{" "}
                Clear revisions, bind hardbound manuscripts, and present research posters
                and live demo booths at the{" "}
                <strong className="text-foreground">Research Festival 🏆</strong>.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Interactive Roadmap Component */}
      <InteractiveRoadmap />

      {/* Bottom Cross-links Banner */}
      <div className="border-border bg-muted/40 mt-14 grid gap-4 rounded-3xl border p-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h3 className="font-serif text-lg font-semibold">
            Ready to inspect the formal specifications?
          </h3>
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
