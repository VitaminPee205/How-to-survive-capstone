import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import { GuideBrowser } from "@/components/guide-browser";
import { Badge } from "@/components/ui/badge";
import { getAllGuides, toGuideSummary } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Guides",
  description:
    "Every capstone guide in one place: scoping, proposals, stack choices, git, team charters, documentation, demos, and defense Q&A.",
};

export default function GuidesPage() {
  const guides = getAllGuides().map(toGuideSummary);
  const readingMinutes = guides.reduce((total, guide) => total + guide.readingTime, 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <BookOpen aria-hidden="true" className="size-3" />
          The guide library
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          All the guides
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          {guides.length} practical guides across the four pillars of capstone. Read them
          in order, or search for the problem you have right now.
        </p>
        <div className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs">
          <span>{readingMinutes} minutes of reading</span>
          <span>Updated for the current term</span>
        </div>
      </div>

      <div className="mt-8">
        <GuideBrowser guides={guides} />
      </div>

      <div className="border-border bg-muted/40 mt-12 flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          Not sure where to start? The roadmap maps each guide to a phase.
        </p>
        <Link
          href="/roadmap"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Open the phase roadmap
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
