import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  GraduationCap,
  Handshake,
  ListChecks,
  Map,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { SccReferenceDocuments } from "@/components/scc-reference-documents";
import { SccSchoolNote } from "@/components/scc-school-note";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  sccCollege,
  sccDepartment,
  sccSourceNote,
  sccTimeline,
  sccTimelineTerms,
  sccTrack,
} from "@/content/scc";

export const metadata: Metadata = {
  title: "SCC IT Edition",
  description:
    "The Saint Columban College BSIT capstone edition: SCC SRS structure, use-case requirements, and a configurable timeline filter.",
};

const differences = [
  {
    area: "Front matter",
    general: "Title, abstract, and table of contents",
    scc: "Cover page, signature page, change history, preface, TOC, and list of figures/tables",
  },
  {
    area: "Requirements",
    general: "Requirement IDs and acceptance criteria",
    scc: "Use-case-driven Section 3.2 with actor, preconditions, main flow, alternates, and postconditions",
  },
  {
    area: "Panel roles",
    general: "Adviser and panel",
    scc: "Project Manager, System Developer, System QA, Adviser, Chairperson, Client, Technical Panel, Dean",
  },
  {
    area: "Timeline",
    general: "Plan → Build → Document → Defend",
    scc: `Proposal/SRS/SDD/SPMP in ${sccTimelineTerms[1].yearLevel} ${sccTimelineTerms[1].semester} (AY ${sccTimelineTerms[1].academicYear}) → build/STD/final docs/defense in ${sccTimelineTerms[2].yearLevel} ${sccTimelineTerms[2].semester} (AY ${sccTimelineTerms[2].academicYear}), filterable by term and document.`,
  },
];

export default function SccEditionPage() {
  const term1 = sccTimeline.filter((milestone) => milestone.term === 1);
  const term2 = sccTimeline.filter((milestone) => milestone.term === 2);
  const term1Info = sccTimelineTerms[1];
  const term2Info = sccTimelineTerms[2];

  return (
    <div>
      <section className="border-border relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="paper-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Badge variant="outline" className="gap-2">
            <GraduationCap aria-hidden="true" className="size-3" />
            {sccCollege} · {sccDepartment} · {sccTrack}
          </Badge>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            How to survive capstone,
            <br />
            <span className="text-primary italic">SCC IT edition.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
            Built around the SRS structure your panel actually expects: cover and
            signature pages, a real change history, use-case requirements, and a
            configurable timeline that you can filter by term and document.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg" className="rounded-full">
              <a href="#ramstone-templates">
                Open the RAMSTONE templates
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href="/scc/timeline">
                <CalendarDays aria-hidden="true" className="size-4" />
                Filter the timeline
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href="/scc/srs">
                <FileText aria-hidden="true" className="size-4" />
                Open the SRS guide
              </Link>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl text-xs leading-relaxed">
            Based on the SCC College of Computing Studies BSIT SRS format. This is an
            unofficial student resource; confirm the current format with your adviser.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/scc/srs"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <FileText aria-hidden="true" className="size-4" />
            </span>
            <h2 className="group-hover:text-primary mt-3.5 font-serif text-xl font-semibold">
              SCC IT SRS
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Cover, signatures, change history, preface, and use-case requirements.
            </p>
          </Link>

          <Link
            href="/scc/timeline"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <CalendarDays aria-hidden="true" className="size-4" />
            </span>
            <h2 className="group-hover:text-primary mt-3.5 font-serif text-xl font-semibold">
              Timeline filter
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Filter milestones by academic term and document to see role deliverables.
            </p>
          </Link>

          <Link
            href="/templates"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-4" />
            </span>
            <h2 className="group-hover:text-primary mt-3.5 font-serif text-xl font-semibold">
              Templates &amp; guides
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              MOA, SRS, SDD, SPMP, and STD PDFs paired with writing guides.
            </p>
          </Link>
        </div>

        <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground mt-5 rounded-xl border px-4 py-3 text-xs leading-relaxed">
          <p className="flex items-start gap-2">
            <ShieldCheck
              aria-hidden="true"
              className="text-phase-document mt-0.5 size-4 shrink-0"
            />
            <span>
              <strong className="text-foreground font-medium">BSIT only:</strong> CS uses
              a different format and timeline. {sccSourceNote}
            </span>
          </p>
        </div>

        <SccSchoolNote />

        <div className="mt-10">
          <SccReferenceDocuments />
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              General track vs. SCC IT edition
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Same ISO/IEC/IEEE discipline, adapted to the SCC BSIT headings and two-term
              schedule.
            </p>
          </div>
          <div className="border-border mt-6 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[44rem] border-collapse text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {["Area", "General standards track", "SCC IT edition"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {differences.map((row) => (
                  <tr key={row.area} className="border-border border-t align-top">
                    <td className="px-4 py-3 font-medium">{row.area}</td>
                    <td className="text-muted-foreground px-4 py-3">{row.general}</td>
                    <td className="px-4 py-3">{row.scc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-2xl font-semibold">Choosing your client</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="border-border bg-card rounded-2xl border p-5">
                <Building2 aria-hidden="true" className="text-primary size-5" />
                <h4 className="mt-2.5 font-medium">Internal SCC office</h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Partner with a department, library, clinic, registrar, or student org
                  staff owner who can verify workflows and sign the MOA.
                </p>
              </div>
              <div className="border-border bg-card rounded-2xl border p-5">
                <Handshake aria-hidden="true" className="text-primary size-5" />
                <h4 className="mt-2.5 font-medium">External business or org</h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Pick a reachable local contact who can meet at least twice, explain
                  current workarounds, and confirm scope—see the{" "}
                  <Link
                    href="/roles/project-manager"
                    className="text-primary font-medium hover:underline"
                  >
                    PM playbook
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              Two-term milestone overview
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Dates are editable defaults in{" "}
              <code className="bg-muted rounded px-1.5 py-0.5 text-xs">
                content/scc.ts
              </code>
              .
            </p>
          </div>
          <Link
            href="/scc/timeline"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            Open the filterable timeline
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border-border bg-card rounded-2xl border p-5">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Map aria-hidden="true" className="text-primary size-4" />
              {term1Info.yearLevel} · {term1Info.semester} (AY {term1Info.academicYear})
            </h3>
            <ul className="mt-3 space-y-2">
              {term1.map((milestone) => (
                <li
                  key={milestone.id}
                  className="text-muted-foreground flex items-start gap-2 text-sm"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-3.5 shrink-0"
                  />
                  {milestone.title}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-border bg-card rounded-2xl border p-5">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Sparkles aria-hidden="true" className="text-primary size-4" />
              {term2Info.yearLevel} · {term2Info.semester} (AY {term2Info.academicYear})
            </h3>
            <ul className="mt-3 space-y-2">
              {term2.map((milestone) => (
                <li
                  key={milestone.id}
                  className="text-muted-foreground flex items-start gap-2 text-sm"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-3.5 shrink-0"
                  />
                  {milestone.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="border-border bg-muted/40 flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Need the broader capstone playbook?
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
              The general guides, role playbooks, and standards track still apply to the
              teamwork, build, testing, and defense parts of the SCC IT capstone.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/guides">Browse guides</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/roles">Role playbooks</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
