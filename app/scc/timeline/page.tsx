import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SccSchoolNote } from "@/components/scc-school-note";
import { SccTimeline } from "@/components/scc-timeline";
import { Button } from "@/components/ui/button";
import {
  sccTermFilterLabel,
  sccTermLabel,
  sccTimeline,
  sccTimelineTerms,
  sccTrack,
} from "@/content/scc";
import { templates } from "@/content/templates";
import { getGuideBySlug } from "@/lib/content";

export const metadata: Metadata = {
  title: "SCC IT Capstone Timeline",
  description:
    "Filter the SCC IT capstone timeline by academic year, year level, semester, and document. See deliverables, PM/developer/QA focus, guides, and templates for each milestone.",
};

const milestones = sccTimeline.map((milestone) => ({
  id: milestone.id,
  term: milestone.term,
  termLabel: sccTermLabel(milestone.term),
  termFilterLabel: sccTermFilterLabel(milestone.term),
  timing: milestone.timing,
  title: milestone.title,
  phase: milestone.phase,
  focus: milestone.focus,
  deliverables: milestone.deliverables,
  documents: milestone.documents,
  roleFocus: milestone.roleFocus,
  guides: milestone.guideSlugs
    .map((slug) => getGuideBySlug(slug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide))
    .map((guide) => ({ slug: guide.slug, title: guide.title })),
  templates: milestone.templateSlugs
    .map((slug) => templates.find((template) => template.slug === slug))
    .filter((template): template is NonNullable<typeof template> => Boolean(template))
    .map((template) => ({
      slug: template.slug,
      title: template.title,
      file: template.file,
    })),
}));

export default function SccTimelinePage() {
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
          <li>
            <Link href="/scc" className="hover:text-foreground">
              SCC edition
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground font-semibold" aria-current="page">
            Timeline
          </li>
        </ol>
      </nav>

      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          The SCC IT capstone timeline
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          {sccTimeline.length} milestones across AY {sccTimelineTerms[1].academicYear} →{" "}
          {sccTimelineTerms[2].academicYear} ({sccTrack}). Filter by term or document to
          focus on what is due right now.
        </p>
      </div>

      <SccSchoolNote />

      <div className="mt-8">
        <SccTimeline milestones={milestones} />
      </div>

      <p className="text-muted-foreground mt-6 text-xs">
        Academic years and timing windows are editable defaults in{" "}
        <code className="bg-muted rounded px-1.5 py-0.5 font-mono">content/scc.ts</code>.
      </p>

      <div className="border-t-primary border-border bg-card mt-10 flex flex-col gap-4 border border-t-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-display text-xl font-extrabold">
            Need the SCC IT document structure?
          </h2>
          <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
            The SCC SRS page maps the cover page, signature page, change history, preface,
            use cases, and appendices to the attached BSIT format.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/scc/srs">
              Open the SCC SRS
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/scc">SCC edition home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
