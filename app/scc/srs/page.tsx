import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  GitBranch,
  ListChecks,
  RefreshCw,
  ShieldCheck,
  Users,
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
    <div className="mx-auto w-full max-w-none px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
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

      <header className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-3xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          The SCC IT Software Requirements Specification
        </h1>
        <p className="text-muted-foreground mt-3 max-w-3xl text-lg leading-relaxed">
          Modeled on the SRS used by the SCC College of Computing Studies: cover and
          signature pages, change history, preface, use-case-driven requirements, and
          appendices. Use this as the document skeleton before you start writing.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary">
            <FileText aria-hidden="true" className="size-3" />
            SCC IT · BSIT · SRS
          </Badge>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button asChild className="h-auto min-h-10 whitespace-normal py-2 text-center">
            <a href="/reference/scc/ramstone-srs.pdf" download>
              <Download aria-hidden="true" className="size-4" />
              Download RAMSTONE SRS template (PDF · 56p)
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/templates">
              <FileText aria-hidden="true" className="size-4" />
              Browse the PDF document set
            </Link>
          </Button>
          <Button asChild variant="outline">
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
        className="border-border-strong bg-card/95 sticky top-16 z-20 mt-8 rounded-xl border-2 p-3 backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted-foreground mr-1 font-mono text-[11px] font-bold uppercase">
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
              className="border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground rounded-md border px-2.5 py-1 font-semibold transition-colors"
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

      <section className="mt-10 scroll-mt-28" aria-labelledby="sections-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="sections-heading" className="font-serif text-2xl font-semibold">
            The document skeleton
          </h2>
          <span className="text-muted-foreground text-xs">
            Click any chapter to expand subsections
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {sccSrsSections.map((section, idx) => (
            <details
              key={section.number}
              open={idx === 0}
              className="border-border bg-card group rounded-2xl border p-4 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="border-primary/20 bg-primary/10 text-primary flex size-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold">
                    {section.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-lg font-semibold">
                      {section.title}
                    </span>
                    <span className="text-muted-foreground block text-xs">
                      {section.detail}
                    </span>
                  </span>
                </span>
                <span className="text-muted-foreground inline-flex shrink-0 items-center gap-1.5 text-xs">
                  {section.children ? `${section.children.length} parts` : ""}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 transition-transform group-open:rotate-180"
                  />
                </span>
              </summary>

              {section.children && (
                <ul className="border-border mt-4 space-y-2.5 border-t pt-4 pl-2">
                  {section.children.map((child) => (
                    <li
                      key={child.number}
                      className={cn(
                        "flex items-baseline gap-2.5",
                        child.number.split(".").length > 2 && "ml-4",
                      )}
                    >
                      <span className="text-primary shrink-0 font-mono text-xs font-semibold">
                        {child.number}
                      </span>
                      <div className="text-xs leading-relaxed">
                        <span className="text-foreground font-semibold">
                          {child.title}:
                        </span>{" "}
                        <span className="text-muted-foreground">{child.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 scroll-mt-28" aria-labelledby="use-case-heading">
        <div className="border-primary/25 bg-primary/5 rounded-2xl border p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="bg-background text-primary flex size-9 shrink-0 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 id="use-case-heading" className="font-serif text-2xl font-semibold">
                Section 3.2 is use-case driven
              </h2>
              <p className="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-relaxed">
                Write each functional requirement as a goal-level use case (e.g.,{" "}
                <strong className="text-foreground font-medium">Manage Products</strong>,
                not <em>Display Product</em>) with actor, flows, and postconditions.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {sccUseCaseFields.map((field) => (
              <div
                key={field.label}
                className="border-border bg-background/80 rounded-xl border p-3"
              >
                <p className="text-xs font-semibold">{field.label}</p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {field.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Distilled Use Case Diagram & Ripple Effect Reference */}
      <section
        className="mt-10 grid scroll-mt-28 gap-5 lg:grid-cols-2"
        aria-labelledby="use-case-diagram-heading"
      >
        <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2
                id="use-case-diagram-heading"
                className="font-serif text-xl font-semibold"
              >
                Use Case Diagram Rules (Appendix 4.1)
              </h2>
              <Link
                href="/diagrams"
                className="text-primary shrink-0 text-xs font-medium hover:underline"
              >
                Full diagram guide →
              </Link>
            </div>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {sccUseCaseDiagramGuide.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="border-border bg-muted/40 rounded-xl border p-3 text-xs">
                <code className="text-primary font-semibold">{"<<include>>"}</code>
                <p className="text-muted-foreground mt-1">
                  Mandatory dependency. Arrow points <strong>base → included</strong>.
                </p>
              </div>
              <div className="border-border bg-muted/40 rounded-xl border p-3 text-xs">
                <code className="text-primary font-semibold">{"<<extend>>"}</code>
                <p className="text-muted-foreground mt-1">
                  Optional behavior. Arrow points <strong>extension → base</strong>.
                </p>
              </div>
            </div>
          </div>

          <details className="border-border/70 group mt-4 border-t pt-3">
            <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <GitBranch className="text-primary size-3.5" />
                Show all {sccUseCaseDiagramGuide.elements.length} notation rules
              </span>
              <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="mt-3 space-y-2 text-xs">
              {sccUseCaseDiagramGuide.elements.map((el) => (
                <li key={el.name} className="text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">{el.name}</strong> ({el.notation}):{" "}
                  {el.rule}
                </li>
              ))}
            </ul>
          </details>
        </div>

        <div
          id="ripple-effect-heading"
          className="border-border bg-card flex scroll-mt-28 flex-col justify-between rounded-2xl border p-5 sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold">
                The 6-Document Ripple Effect
              </h2>
              <Link
                href="/standards/traceability"
                className="text-primary shrink-0 text-xs font-medium hover:underline"
              >
                RTM guide →
              </Link>
            </div>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {sccUseCaseChangeRippleEffect.law}
            </p>
          </div>

          <details className="border-border/70 group mt-4 border-t pt-3" open>
            <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="text-primary size-3.5" />
                Impact cascade when a use case changes
              </span>
              <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" />
            </summary>
            <ol className="mt-3 space-y-1.5 text-xs">
              {sccUseCaseChangeRippleEffect.cascadeStages.map((stage) => (
                <li key={stage.step} className="text-muted-foreground leading-relaxed">
                  <span className="text-primary font-mono font-semibold">
                    {stage.step}.
                  </span>{" "}
                  <strong className="text-foreground">{stage.doc}</strong> ({stage.owner}
                  ): {stage.impact}
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="roles-heading">
        <h2 id="roles-heading" className="font-serif text-2xl font-semibold">
          Who writes and approves it
        </h2>
        <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[38rem] border-collapse text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold">
                  Role
                </th>
                <th className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold">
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

        <details className="border-border bg-card group mt-3 rounded-xl border p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-2">
              <Users aria-hidden="true" className="text-primary size-3.5" />
              Signature sheet reviewers &amp; approvers ({sccSrsReviewers.length})
            </span>
            <ChevronDown className="text-muted-foreground size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {sccSrsReviewers.map((reviewer) => (
              <li
                key={reviewer}
                className="text-muted-foreground flex items-start gap-2 text-xs leading-relaxed"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-3.5 shrink-0"
                />
                {reviewer}
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section className="mt-10 scroll-mt-28" aria-labelledby="questions-heading">
        <details className="border-border bg-card group rounded-2xl border p-5" open>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <h2 id="questions-heading" className="font-serif text-2xl font-semibold">
              Panel questions to prepare ({sccSrsPanelQuestions.length})
            </h2>
            <ChevronDown className="text-muted-foreground size-5 transition-transform group-open:rotate-180" />
          </summary>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {sccSrsPanelQuestions.map((question, index) => (
              <li
                key={question}
                className="border-border bg-background/60 flex gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed"
              >
                <span className="text-primary font-mono text-xs font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{question}</span>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section className="mt-10 scroll-mt-28" aria-labelledby="downloads-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="downloads-heading" className="font-serif text-2xl font-semibold">
            Download the RAMSTONE PDF set
          </h2>
          <Link
            href="/templates"
            className="text-primary text-xs font-medium hover:underline"
          >
            All templates →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { code: "SRS", pages: "56p", size: "3.7 MB", file: "ramstone-srs.pdf" },
            { code: "SDD", pages: "117p", size: "13.1 MB", file: "ramstone-sdd.pdf" },
            { code: "STD", pages: "84p", size: "2.4 MB", file: "ramstone-std.pdf" },
            { code: "SPMP", pages: "61p", size: "2.7 MB", file: "ramstone-spmp.pdf" },
            { code: "MOA", pages: "8p", size: "244 KB", file: "ramstone-moa.pdf" },
          ].map((item) => (
            <a
              key={item.code}
              href={`/reference/scc/${item.file}`}
              download
              className="group border-border bg-card hover:border-primary/40 flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 transition-colors"
            >
              <div>
                <span className="block text-sm font-semibold">{item.code}</span>
                <span className="text-muted-foreground font-mono text-[11px]">
                  {item.pages} · {item.size}
                </span>
              </div>
              <Download
                aria-hidden="true"
                className="text-primary size-4 shrink-0 transition-transform group-hover:translate-y-0.5"
              />
            </a>
          ))}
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
