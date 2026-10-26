import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  Download,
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

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/scc/srs"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <h2 className="group-hover:text-primary mt-4 font-serif text-xl font-semibold">
              SCC IT SRS
            </h2>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              The exact document skeleton: cover, signatures, change history, preface,
              Introduction, Overall Description, use cases, and appendices.
            </p>
            <span className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the SRS guide
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>

          <Link
            href="/scc/timeline"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
            <h2 className="group-hover:text-primary mt-4 font-serif text-xl font-semibold">
              Timeline filter
            </h2>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              Filter the capstone milestones by term and document. Each milestone shows
              deliverables, PM/developer/QA focus, guides, and the PDF set.
            </p>
            <span className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              Filter the timeline
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>

          <Link
            href="/templates"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-5" />
            </span>
            <h2 className="group-hover:text-primary mt-4 font-serif text-xl font-semibold">
              Document set
            </h2>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              Open the RAMSTONE PDF set: MOA, SRS, SDD, SPMP, and STD examples from an SCC
              BSIT capstone.
            </p>
            <span className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              Browse the PDF set
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>

          <a
            href="#ramstone-templates"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <h2 className="group-hover:text-primary mt-4 font-serif text-xl font-semibold">
              RAMSTONE templates
            </h2>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              RAMSTONE document set: MOA (8p), SRS (42p), SDD (135p), SPMP (57p), and STD
              (122p) as PDFs.
            </p>
            <span className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              View the PDF set
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </div>

        <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground mt-6 rounded-2xl border p-4 text-sm leading-relaxed">
          <p className="flex items-start gap-2">
            <ShieldCheck
              aria-hidden="true"
              className="text-phase-document mt-0.5 size-4 shrink-0"
            />
            <span>
              <span className="text-foreground font-medium">BSIT only.</span> This edition
              follows the IT capstone SRS format. CS has a different capstone style and
              timeline; do not reuse this SRS structure for CS without adviser approval.{" "}
              {sccSourceNote}
            </span>
          </p>
        </div>

        <SccSchoolNote />

        <div className="mt-12">
          <SccReferenceDocuments />
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              What changes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              The general guide vs. the SCC IT edition
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              The general standards track teaches ISO/IEC/IEEE structures. This edition
              adapts the same discipline to the SCC BSIT format and timeline.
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
                        className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase"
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
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Client setup
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Who is your client?
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              The SCC edition needs a real client who can validate requirements, meet at
              least twice, and sign the MOA. You have two common options:
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border-border bg-card rounded-2xl border p-5">
              <Building2 aria-hidden="true" className="text-primary size-5" />
              <h3 className="mt-3 font-medium">Use the school as the client</h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Work with an SCC office, department, library, clinic, registrar, or
                student organization. The staff member who owns the process is the client,
                provides the real workflow, and signs off.
              </p>
            </div>
            <div className="border-border bg-card rounded-2xl border p-5">
              <Handshake aria-hidden="true" className="text-primary size-5" />
              <h3 className="mt-3 font-medium">Find a client you can reach</h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Ask the PM or any teammate for a business, organization, or community
                contact they already know. The client must be able to meet, explain the
                current workaround, and confirm the scope.
              </p>
            </div>
          </div>

          <p className="text-muted-foreground mt-4 max-w-3xl text-xs leading-relaxed">
            The PM owns client hunting and the MOA, but any team member can source the
            lead. Avoid a client who cannot meet twice, cannot describe the workflow, or
            expects the team to fund the project. See the{" "}
            <Link
              href="/roles/project-manager"
              className="text-primary font-medium hover:underline"
            >
              PM playbook
            </Link>{" "}
            and the{" "}
            <Link
              href="/guides/writing-a-proposal-that-gets-approved"
              className="text-primary font-medium hover:underline"
            >
              proposal guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              How to use it
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with your term, then open the documents
            </h2>
            <ol className="mt-5 space-y-3">
              {[
                "Update sccTimelineTerms and each milestone's timing in content/scc.ts when the prospectus or capstone calendar changes.",
                "Open the SCC SRS guide before writing the document and use the RAMSTONE SRS PDF as the structural example.",
                "Use the timeline filter to see the deliverables, PM/developer/QA focus, and guides for your current milestone.",
                "Use the general build, git, testing, and defense guides for the parts that are not SCC-specific.",
              ].map((step, index) => (
                <li
                  key={step}
                  className="border-border bg-card flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed"
                >
                  <span className="text-primary font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="border-border bg-card rounded-2xl border p-4">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
                <Map aria-hidden="true" className="text-primary size-4" />
                {term1Info.yearLevel} · {term1Info.semester}
              </h3>
              <p className="text-muted-foreground mt-1 text-[11px] font-medium tracking-[0.08em] uppercase">
                AY {term1Info.academicYear}
              </p>
              <ul className="mt-3 space-y-2">
                {term1.map((milestone) => (
                  <li
                    key={milestone.id}
                    className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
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
            <div className="border-border bg-card rounded-2xl border p-4">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
                <Sparkles aria-hidden="true" className="text-primary size-4" />
                {term2Info.yearLevel} · {term2Info.semester}
              </h3>
              <p className="text-muted-foreground mt-1 text-[11px] font-medium tracking-[0.08em] uppercase">
                AY {term2Info.academicYear}
              </p>
              <ul className="mt-3 space-y-2">
                {term2.map((milestone) => (
                  <li
                    key={milestone.id}
                    className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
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
            <div className="border-border bg-muted/40 rounded-2xl border p-4 sm:col-span-2">
              <p className="text-muted-foreground text-xs leading-relaxed">
                <span className="text-foreground font-medium">
                  Timeline dates are configurable.
                </span>{" "}
                Academic years, year levels, semesters, and timing windows are editable
                defaults. Update <span className="font-mono">sccTimelineTerms</span> and
                each milestone&apos;s <span className="font-mono">timing</span> in{" "}
                <span className="font-mono">content/scc.ts</span> to match the prospectus;
                keep the term and milestone IDs stable.
              </p>
              <Link
                href="/scc/timeline"
                className="text-primary mt-2 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              >
                Open the filterable timeline
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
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
