import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, Info, ListChecks } from "lucide-react";

import { SccSchoolNote } from "@/components/scc-school-note";
import { SccTimeline } from "@/components/scc-timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  sccTermFilterLabel,
  sccTermLabel,
  sccTimeline,
  sccTimelineConfigNote,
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

const documents = new Set(sccTimeline.flatMap((milestone) => milestone.documents));

export default function SccTimelinePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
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
          <li className="text-foreground/80" aria-current="page">
            Timeline
          </li>
        </ol>
      </nav>

      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <CalendarDays aria-hidden="true" className="size-3" />
          SCC IT · Timeline filter
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          The SCC IT capstone timeline
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Follow the {sccTrack} flow from proposal to defense. Filter by academic year and
          term or by document, then open the guides and templates for the milestone you
          are in.
        </p>
      </div>

      <div className="border-border text-muted-foreground mt-6 flex flex-wrap gap-4 border-y py-4 text-xs">
        <span className="inline-flex items-center gap-1.5">
          <ListChecks aria-hidden="true" className="text-primary size-3.5" />
          {sccTimeline.length} milestones
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" className="text-primary size-3.5" />
          AY {sccTimelineTerms[1].academicYear} → {sccTimelineTerms[2].academicYear}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <FileText aria-hidden="true" className="text-primary size-3.5" />
          {documents.size} document filters
        </span>
      </div>

      <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground mt-6 rounded-2xl border p-4 text-sm leading-relaxed">
        <p className="flex items-start gap-2">
          <Info
            aria-hidden="true"
            className="text-phase-document mt-0.5 size-4 shrink-0"
          />
          <span>
            <span className="text-foreground font-medium">Configurable timeline.</span>{" "}
            {sccTimelineConfigNote}
          </span>
        </p>
      </div>

      <SccSchoolNote />

      <div className="mt-8">
        <SccTimeline milestones={milestones} />
      </div>

      <div className="border-border bg-muted/40 mt-10 flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-serif text-xl font-semibold">
            Need the SCC IT document structure?
          </h2>
          <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
            The SCC SRS page maps the cover page, signature page, change history, preface,
            use cases, and appendices to the attached BSIT format.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link href="/scc/srs">
              Open the SCC SRS
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/scc">SCC edition home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
