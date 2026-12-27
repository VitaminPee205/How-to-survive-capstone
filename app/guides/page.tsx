import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GuideBrowser } from "@/components/guide-browser";
import { SemanticGuideFinder } from "@/components/semantic-guide-finder";
import { getAllGuides, toGuideSummary } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Guides",
  description:
    "Every capstone guide in one place: scoping, proposals, stack choices, git, team charters, documentation, demos, and defense Q&A.",
};

export default function GuidesPage() {
  const guideRecords = getAllGuides();
  const guides = guideRecords.map(toGuideSummary);
  const headingsBySlug = Object.fromEntries(
    guideRecords.map((guide) => [
      guide.slug,
      guide.headings.map((heading) => ({ id: heading.id, text: heading.text })),
    ]),
  );
  const readingMinutes = guides.reduce((total, guide) => total + guide.readingTime, 0);

  return (
    <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-border-strong flex flex-col gap-3 border-b-2 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
            All the guides
          </h1>
          <p className="text-muted-foreground mt-3 text-base leading-relaxed">
            Practical field chapters across all four pillars. Read in phase order or pull
            the exact problem your team hit today.
          </p>
        </div>
        <div className="border-border bg-card shrink-0 rounded-lg border px-3.5 py-2 font-mono text-xs font-bold">
          {guides.length} GUIDES · {readingMinutes} MIN TOTAL
        </div>
      </div>

      <div className="mt-8">
        <SemanticGuideFinder />
      </div>

      <div className="border-border-strong mt-10 flex flex-wrap items-baseline justify-between gap-2 border-b-2 pb-2">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          Browse the full index
        </h2>
        <span className="text-muted-foreground font-mono text-[11px] font-bold tracking-[0.08em] uppercase">
          Keyword filter · {guides.length} guides
        </span>
      </div>

      <div className="mt-4">
        <GuideBrowser guides={guides} headingsBySlug={headingsBySlug} />
      </div>

      <div className="border-t-primary border-border bg-card mt-12 flex flex-col gap-3 border border-t-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          Not sure where to start? The interactive roadmap wires every guide directly to
          its defense milestone.
        </p>
        <Link
          href="/roadmap"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
        >
          Open the phase roadmap
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
