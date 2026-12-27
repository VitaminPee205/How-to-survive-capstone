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
      <section className="border-border-strong bg-spine text-spine-foreground border-b-2">
        <div className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.02] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            How to survive capstone,
            <br />
            <span className="text-spine-accent">SCC IT edition.</span>
          </h1>
          <p className="text-spine-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
            Built around the SRS structure your panel actually expects: cover and
            signature pages, a real change history, use-case requirements, and a
            configurable timeline filterable by term and document.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-spine-border bg-spine-elevated text-spine-foreground"
            >
              <GraduationCap aria-hidden="true" className="size-3.5" />
              {sccCollege} · {sccDepartment} · {sccTrack}
            </Badge>
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Button
              asChild
              size="lg"
              className="bg-spine-accent text-spine-accent-foreground hover:bg-spine-accent/90"
            >
              <a href="#ramstone-templates">
                Open the RAMSTONE templates
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="spine"
              size="lg"
              className="border-spine-border text-white hover:bg-white/10"
            >
              <Link href="/scc/timeline">
                <CalendarDays aria-hidden="true" className="size-4" />
                Filter the timeline
              </Link>
            </Button>
            <Button
              asChild
              variant="spine"
              size="lg"
              className="border-spine-border text-white hover:bg-white/10"
            >
              <Link href="/scc/srs">
                <FileText aria-hidden="true" className="size-4" />
                Open the SRS guide
              </Link>
            </Button>
          </div>
          <p className="text-spine-muted mt-5 max-w-2xl text-xs leading-relaxed">
            Based on the SCC College of Computing Studies BSIT SRS format. Unofficial
            student resource; confirm the current format with your adviser.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="border-border-strong bg-card divide-border grid grid-cols-1 divide-y overflow-hidden rounded-xl border-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <Link
            href="/scc/srs"
            className="group hover:bg-muted/50 flex flex-col justify-between p-5 transition-colors"
          >
            <div>
              <span className="text-primary font-mono text-xs font-bold">01 · SRS</span>
              <h2 className="group-hover:text-primary mt-2 font-display text-xl font-extrabold">
                SCC IT SRS
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Cover, signatures, change history, preface, and use-case requirements.
              </p>
            </div>
            <span className="text-primary mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold">
              Open skeleton <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </Link>

          <Link
            href="/scc/timeline"
            className="group hover:bg-muted/50 flex flex-col justify-between p-5 transition-colors"
          >
            <div>
              <span className="text-coral font-mono text-xs font-bold">
                02 · SCHEDULE
              </span>
              <h2 className="group-hover:text-primary mt-2 font-display text-xl font-extrabold">
                Timeline filter
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Filter milestones by academic term and document to see role deliverables.
              </p>
            </div>
            <span className="text-primary mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold">
              Filter schedule <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </Link>

          <Link
            href="/templates"
            className="group hover:bg-muted/50 flex flex-col justify-between p-5 transition-colors"
          >
            <div>
              <span className="text-primary font-mono text-xs font-bold">
                03 · SPECIMENS
              </span>
              <h2 className="group-hover:text-primary mt-2 font-display text-xl font-extrabold">
                Templates &amp; guides
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                MOA, SRS, SDD, SPMP, and STD PDFs paired with writing guides.
              </p>
            </div>
            <span className="text-primary mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold">
              View 5 PDFs <ListChecks aria-hidden="true" className="size-3.5" />
            </span>
          </Link>
        </div>

        <div className="border-phase-document/35 bg-phase-document/8 text-muted-foreground mt-5 rounded-lg border px-4 py-3 text-xs leading-relaxed">
          <p className="flex items-start gap-2">
            <ShieldCheck
              aria-hidden="true"
              className="text-phase-document mt-0.5 size-4 shrink-0"
            />
            <span>
              <strong className="text-foreground font-semibold">BSIT only:</strong> CS
              uses a different format and timeline. {sccSourceNote}
            </span>
          </p>
        </div>

        <SccSchoolNote />

        <div className="mt-10">
          <SccReferenceDocuments />
        </div>
      </section>

      <section className="border-border bg-muted/55 border-y">
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              General track vs. SCC IT edition
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Same core structure, adjusted to fit the SCC BSIT headings and two-term
              schedule.
            </p>
          </div>
          <div className="border-border bg-card mt-6 overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[44rem] border-collapse text-sm">
              <thead className="bg-muted">
                <tr>
                  {["Area", "General standards track", "SCC IT edition"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="text-muted-foreground px-4 py-3 text-left font-mono text-xs font-bold uppercase"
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
                    <td className="px-4 py-3 font-semibold">{row.area}</td>
                    <td className="text-muted-foreground px-4 py-3">{row.general}</td>
                    <td className="px-4 py-3">{row.scc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-2xl font-extrabold">Choosing your client</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="border-t-primary border-border bg-card border border-t-4 p-5">
                <div className="flex items-center gap-2">
                  <Building2 aria-hidden="true" className="text-primary size-4.5" />
                  <h4 className="font-display text-base font-bold">
                    Internal SCC office
                  </h4>
                </div>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Partner with a department, library, clinic, registrar, or student org
                  staff owner who can verify workflows and sign the MOA.
                </p>
              </div>
              <div className="border-t-coral border-border bg-card border border-t-4 p-5">
                <div className="flex items-center gap-2">
                  <Handshake aria-hidden="true" className="text-coral size-4.5" />
                  <h4 className="font-display text-base font-bold">
                    External business or org
                  </h4>
                </div>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  Pick a reachable local contact who can meet at least twice, explain
                  current workarounds, and confirm scope—see the{" "}
                  <Link
                    href="/roles/project-manager"
                    className="text-primary font-semibold hover:underline"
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

      <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">
              Two-term milestone overview
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Dates are editable defaults in{" "}
              <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-xs">
                content/scc.ts
              </code>
              .
            </p>
          </div>
          <Link
            href="/scc/timeline"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
          >
            Open the filterable timeline
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="border-t-primary border-border bg-card border border-t-4 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold">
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
          <div className="border-t-coral border-border bg-card border border-t-4 p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold">
              <Sparkles aria-hidden="true" className="text-coral size-4" />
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
                    className="text-coral mt-0.5 size-3.5 shrink-0"
                  />
                  {milestone.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 pb-14 sm:px-6 lg:px-8">
        <div className="border-border bg-card flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-display text-xl font-extrabold">
              Need the broader capstone playbook?
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
              The general guides, role playbooks, and standards track apply directly to
              teamwork, build, testing, and oral defense in the SCC IT capstone.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href="/guides">Browse guides</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/roles">Role playbooks</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
