import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Layers,
  ListChecks,
  RefreshCw,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { SccSchoolNote } from "@/components/scc-school-note";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import {
  sccCollege,
  sccDepartment,
  sccFrontMatter,
  sccSrsPanelQuestions,
  sccSrsResponsibilities,
  sccSrsReviewers,
  sccSrsSections,
  sccSourceNote,
  sccTrack,
  sccUseCaseChangeRippleEffect,
  sccUseCaseDiagramGuide,
  sccUseCaseFields,
} from "@/content/scc";
import { ROLES } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "SCC IT Software Requirements Specification",
  description:
    "The SCC BSIT SRS structure: cover page, signature page, change history, preface, Introduction, Overall Description, use-case requirements, and appendices.",
};

export default function SccSrsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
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
            SRS
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <FileText aria-hidden="true" className="size-3" />
          SCC IT · BSIT · SRS
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          The SCC IT Software Requirements Specification
        </h1>
        <p className="text-muted-foreground mt-3 text-lg leading-relaxed">
          Modeled on the SRS used by the SCC College of Computing Studies: cover and
          signature pages, change history, preface, use-case-driven requirements, and
          appendices. Use this as the document skeleton before you start writing.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <a href="/reference/scc/ramstone-srs.pdf" download>
              <Download aria-hidden="true" className="size-4" />
              Download RAMSTONE SRS template (PDF · 42p)
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/templates">
              <FileText aria-hidden="true" className="size-4" />
              Browse the PDF document set
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/scc/timeline">
              <CalendarDays aria-hidden="true" className="size-4" />
              Open the timeline
            </Link>
          </Button>
        </div>
        <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
          {sccSourceNote}
        </p>
      </header>

      <SccSchoolNote />

      {/* Quick-Jump Section Bar to reduce scrolling fatigue */}
      <nav
        aria-label="SRS page sections"
        className="border-border bg-card/85 sticky top-16 z-20 mt-8 rounded-2xl border p-3 shadow-2xs backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted-foreground mr-1 font-mono text-[11px] font-semibold uppercase">
            Jump to:
          </span>
          {[
            { href: "#front-matter-heading", label: "Front Matter" },
            { href: "#sections-heading", label: "Document Skeleton (1–4)" },
            { href: "#use-case-heading", label: "Use Cases (3.2)" },
            { href: "#use-case-diagram-heading", label: "Diagram Rules" },
            { href: "#ripple-effect-heading", label: "Ripple Effect" },
            { href: "#questions-heading", label: "Panel Q&A" },
            { href: "#downloads-heading", label: "PDF Set" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground rounded-full border px-3 py-1 font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="mt-10 scroll-mt-28" aria-labelledby="front-matter-heading">
        <h2
          id="front-matter-heading"
          className="scroll-mt-28 font-serif text-2xl font-semibold"
        >
          Front matter is part of the grade
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
          The SRS is not only Section 3. The cover page identifies the institution and
          group, the signature page establishes approval, and the change history proves
          the document was reviewed and versioned.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="border-border bg-card rounded-3xl border p-6 text-center shadow-sm">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.18em] uppercase">
              {sccCollege}
            </p>
            <p className="text-muted-foreground mt-1 text-[10px] font-semibold tracking-[0.14em] uppercase">
              {sccDepartment}
            </p>
            <p className="text-muted-foreground mt-1 text-[10px] tracking-[0.14em] uppercase">
              Pagadian City
            </p>
            <div className="bg-border my-6 h-px" />
            <p className="font-serif text-2xl font-semibold">
              Software Requirements Specification
            </p>
            <p className="text-muted-foreground mt-1 text-[10px] tracking-[0.18em] uppercase">
              (SRS)
            </p>
            <p className="mt-5 font-serif text-lg font-medium">[Project Title]</p>
            <p className="text-muted-foreground mt-1 text-sm">[Group Name]</p>
            <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
              [Name] — Project Manager
              <br />
              [Name] — System Developer
              <br />
              [Name] — System Quality Assurance
            </p>
            <p className="text-muted-foreground mt-5 text-[10px] tracking-[0.16em] uppercase">
              [Month Year]
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {sccFrontMatter.map((item) => (
              <div
                key={item.title}
                className="border-border bg-card rounded-xl border p-4"
              >
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="sections-heading">
        <h2 id="sections-heading" className="font-serif text-2xl font-semibold">
          The document skeleton
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
          These are the headings from the SCC BSIT SRS format. Keep the numbering and
          ordering unless your adviser gives you an updated template.
        </p>

        <div className="mt-5 space-y-4">
          {sccSrsSections.map((section) => (
            <section
              key={section.number}
              className="border-border bg-card rounded-2xl border p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="border-primary/20 bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold">
                  {section.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-xl font-semibold">{section.title}</h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {section.detail}
                  </p>

                  {section.children && (
                    <ul className="border-border mt-4 space-y-3 border-l pl-4">
                      {section.children.map((child) => (
                        <li
                          key={child.number}
                          className={cn(child.number.split(".").length > 2 && "ml-3")}
                        >
                          <p className="text-primary font-mono text-[10px]">
                            {child.number}
                          </p>
                          <h4 className="text-sm font-semibold">{child.title}</h4>
                          <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                            {child.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="use-case-heading">
        <div className="border-primary/25 bg-primary/5 rounded-2xl border p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="bg-background text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 id="use-case-heading" className="font-serif text-2xl font-semibold">
                Section 3.2 is use-case driven
              </h2>
              <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
                Do not write a flat feature list. Each functional requirement is a use
                case with an actor, preconditions, a numbered main flow, alternate flows,
                and postconditions. The panel will ask you to walk through one.
              </p>
              <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
                Name each use case after the highest-level feature it delivers, not the
                smallest screen that supports it. Use{" "}
                <span className="text-foreground font-medium">Manage Products</span>, not{" "}
                <span className="text-foreground font-medium">Display Product</span>:
                display is one step inside the goal, and an ellipse that only restates a
                screen adds nothing the panel can evaluate.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {sccUseCaseFields.map((field) => (
              <div
                key={field.label}
                className="border-border bg-background/70 rounded-xl border p-3"
              >
                <p className="text-xs font-semibold">{field.label}</p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {field.detail}
                </p>
              </div>
            ))}
          </div>

          <a
            href="/reference/scc/ramstone-srs.pdf"
            download
            className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            <Download aria-hidden="true" className="size-3.5" />
            See the use-case specifications in the RAMSTONE SRS (PDF)
          </a>
        </div>
      </section>

      {/* Use Case Diagram System Design Architecture */}
      <section className="mt-12" aria-labelledby="use-case-diagram-heading">
        <div className="border-border bg-card rounded-3xl border p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="gap-1.5 font-mono text-xs">
                  <Workflow aria-hidden="true" className="size-3.5" />
                  Appendix 4.1 & System Design
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  UML Behavioral Model
                </Badge>
              </div>
              <h2
                id="use-case-diagram-heading"
                className="mt-3 font-serif text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                The Use Case Diagram Architecture
              </h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed sm:text-base">
                {sccUseCaseDiagramGuide.summary}
              </p>
            </div>

            <Button asChild variant="outline" size="sm" className="shrink-0 rounded-full">
              <a
                href={sccUseCaseDiagramGuide.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5"
              >
                <span>GeeksforGeeks Guide</span>
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            </Button>
          </div>

          {/* Diagram Elements Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sccUseCaseDiagramGuide.elements.map((el) => (
              <div
                key={el.name}
                className="border-border bg-background/60 flex flex-col justify-between rounded-2xl border p-4 shadow-xs"
              >
                <div>
                  <h3 className="text-sm font-semibold">{el.name}</h3>
                  <p className="text-primary mt-1 font-mono text-[11px] leading-relaxed font-medium">
                    {el.notation}
                  </p>
                  <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                    {el.description}
                  </p>
                </div>
                <div className="border-border mt-3 border-t pt-2.5">
                  <p className="text-foreground/80 text-[11px] leading-snug font-medium">
                    <span className="text-primary font-bold">Rule: </span>
                    {el.rule}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Include vs Extend Callout Box */}
          <div className="border-border bg-muted/40 mt-6 rounded-2xl border p-5">
            <h3 className="flex items-center gap-2 font-serif text-base font-semibold">
              <GitBranch aria-hidden="true" className="text-primary size-4" />
              The Panel Defense Question: &lt;&lt;include&gt;&gt; vs
              &lt;&lt;extend&gt;&gt;
            </h3>
            <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed sm:text-sm">
              Panelists will scrutinize your dashed lines. Confusing arrow directions or
              using associations between two use cases will immediately hurt your
              documentation score.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-border bg-card rounded-xl border p-4">
                <span className="bg-primary/10 text-primary rounded-md px-2 py-0.5 font-mono text-xs font-semibold">
                  &lt;&lt;include&gt;&gt; (Mandatory)
                </span>
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  Base Use Case ──► Included Use Case
                </p>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  The base use case <strong>cannot complete</strong> without the included
                  use case. Arrow points <strong>forward</strong> to the dependency.
                </p>
                <p className="text-muted-foreground mt-2 text-[11px] italic">
                  Example: <em>Process Checkout</em> ──► <em>Validate Cart Items</em>
                </p>
              </div>

              <div className="border-border bg-card rounded-xl border p-4">
                <span className="bg-primary/10 text-primary rounded-md px-2 py-0.5 font-mono text-xs font-semibold">
                  &lt;&lt;extend&gt;&gt; (Optional / Conditional)
                </span>
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  Extending Use Case ──► Base Use Case
                </p>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  Adds optional behavior at an extension point under specific conditions.
                  Arrow points <strong>backward</strong> to the base use case.
                </p>
                <p className="text-muted-foreground mt-2 text-[11px] italic">
                  Example: <em>Apply Senior Citizen Discount</em> ──►{" "}
                  <em>Compute Total Bill</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Traceability Ripple Effect Section */}
      <section className="mt-12" aria-labelledby="ripple-effect-heading">
        <div className="border-border bg-card rounded-3xl border p-6 sm:p-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1.5 font-mono text-xs">
                <RefreshCw aria-hidden="true" className="text-primary size-3.5" />
                Change Impact & Traceability
              </Badge>
              <Badge
                variant="outline"
                className="border-destructive/30 text-destructive text-[11px]"
              >
                Critical Panel Gate
              </Badge>
            </div>
            <h2
              id="ripple-effect-heading"
              className="mt-3 font-serif text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              The Ripple Effect: Any Change in a Use Case Affects All Documents
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed sm:text-base">
              {sccUseCaseChangeRippleEffect.law}
            </p>
          </div>

          <div className="text-muted-foreground mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs leading-relaxed sm:text-sm">
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-amber-500"
            />
            <div>
              <p className="text-foreground font-semibold">
                Never change code or requirements in isolation.
              </p>
              <p className="mt-0.5">
                During the defense, panels cross-check the SRS against the SDD
                architecture, the database tables, and the STD test cases. If a use case
                is modified in the SRS but the SDD database schema or STD test cases still
                reflect the old version, you will be penalized for a breakdown in
                traceability and uncontrolled scope change.
              </p>
            </div>
          </div>

          {/* Step-by-step Ripple Cascade */}
          <div className="mt-8 space-y-3">
            <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              The 6-Document Impact Cascade:
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sccUseCaseChangeRippleEffect.cascadeStages.map((stage) => (
                <div
                  key={stage.step}
                  className="border-border bg-background/70 flex flex-col justify-between rounded-2xl border p-4 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="border-primary/20 bg-primary/10 text-primary flex size-6 items-center justify-center rounded-full border font-mono text-xs font-semibold">
                        {stage.step}
                      </span>
                      <span className="text-muted-foreground font-mono text-[10px]">
                        {stage.owner}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-base font-semibold">
                      {stage.doc}
                    </h3>
                    <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                      {stage.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick RTM Link */}
          <div className="border-border bg-muted/30 mt-6 flex flex-col gap-3 rounded-2xl border p-4 text-xs leading-relaxed sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Layers aria-hidden="true" className="text-primary size-4 shrink-0" />
              <span>
                Keep your traceability thread synchronized across all 4 phases with the
                Requirements Traceability Matrix (RTM).
              </span>
            </div>
            <Button asChild variant="outline" size="sm" className="shrink-0 rounded-full">
              <Link href="/standards/traceability">
                View RTM Guide
                <ArrowRight aria-hidden="true" className="size-3" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="roles-heading">
        <h2 id="roles-heading" className="font-serif text-2xl font-semibold">
          Who writes and approves it
        </h2>
        <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[38rem] border-collapse text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                  Role
                </th>
                <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                  SRS responsibility
                </th>
              </tr>
            </thead>
            <tbody>
              {ROLES.map((roleId) => (
                <tr key={roleId} className="border-border border-t align-top">
                  <td className="px-4 py-3">
                    <Link
                      href={`/roles/${roleId}`}
                      className="text-primary inline-flex items-center gap-1.5 font-medium hover:underline"
                    >
                      <RoleIcon role={roleId} className="size-3.5" />
                      {roleBySlug[roleId].name}
                    </Link>
                  </td>
                  <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                    {sccSrsResponsibilities[roleId]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-border bg-muted/40 mt-4 rounded-2xl border p-4">
          <p className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase">
            <Users aria-hidden="true" className="size-3.5" />
            Reviewers and approvers
          </p>
          <ul className="mt-2 space-y-1.5">
            {sccSrsReviewers.map((reviewer) => (
              <li
                key={reviewer}
                className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-3.5 shrink-0"
                />
                {reviewer}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="questions-heading">
        <h2 id="questions-heading" className="font-serif text-2xl font-semibold">
          Panel questions to prepare
        </h2>
        <ol className="mt-4 space-y-2">
          {sccSrsPanelQuestions.map((question, index) => (
            <li
              key={question}
              className="border-border bg-card flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed"
            >
              <span className="text-primary font-mono text-xs">
                {String(index + 1).padStart(2, "0")}
              </span>
              {question}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="downloads-heading">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 id="downloads-heading" className="font-serif text-2xl font-semibold">
            Download the document set
          </h2>
          <span className="text-muted-foreground text-xs">
            Five PDFs · SCC BSIT examples
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="/reference/scc/ramstone-srs.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-medium">RAMSTONE — SRS template</span>
                <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  PDF · 42p
                </span>
              </div>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                The 42-page RAMSTONE SRS template with CCS front matter, signature sheet,
                and use cases.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Download PDF (1.06 MB)
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>

          <a
            href="/reference/scc/ramstone-sdd.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-medium">RAMSTONE — SDD template</span>
                <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  PDF · 135p
                </span>
              </div>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                135-page RAMSTONE SDD template: multi-tier diagrams, relational database
                schemas, and API contracts.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Download PDF (11.8 MB)
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>

          <a
            href="/reference/scc/ramstone-std.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-medium">RAMSTONE — STD template</span>
                <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  PDF · 122p
                </span>
              </div>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                122-page RAMSTONE STD template: verification strategies, test execution
                cases, defect logs, and traceability.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Download PDF (7.31 MB)
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>

          <a
            href="/reference/scc/ramstone-spmp.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-medium">RAMSTONE — SPMP template</span>
                <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  PDF · 57p
                </span>
              </div>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                57-page RAMSTONE SPMP template: WBS, milestone schedule, risk register,
                and quality gates.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Download PDF (2.64 MB)
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>

          <a
            href="/reference/scc/ramstone-moa.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors sm:col-span-2"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <Download aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="block font-medium">RAMSTONE — MOA template</span>
                <span className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  PDF · 8p
                </span>
              </div>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                8-page client-developer agreement template for the RAMSTONE capstone at
                Saint Columban College.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Download PDF (244 KB)
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>
        </div>
      </section>

      <div className="border-border bg-muted/40 mt-10 flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-serif text-xl font-semibold">
            Know where the SRS sits in the timeline
          </h2>
          <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
            The timeline filter shows the SRS milestone, its deliverables, the
            PM/developer/QA focus, and the related guides.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link href="/scc/timeline">
              Open the timeline
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/scc">Back to SCC edition</Link>
          </Button>
        </div>
      </div>

      <div className="text-muted-foreground mt-6 flex flex-wrap gap-4 text-xs">
        <Link
          href="/standards"
          className="text-primary inline-flex items-center gap-1.5 font-medium hover:underline"
        >
          <ShieldCheck aria-hidden="true" className="size-3.5" />
          General standards track
        </Link>
        <Link
          href="/roles"
          className="text-primary inline-flex items-center gap-1.5 font-medium hover:underline"
        >
          <Users aria-hidden="true" className="size-3.5" />
          Role playbooks
        </Link>
        <span>
          {sccCollege} · {sccDepartment} · {sccTrack}
        </span>
      </div>
    </div>
  );
}
