import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Download, FileText } from "lucide-react";

import { standardsDocs } from "@/content/standards";

export const metadata: Metadata = {
  title: "Requirements Traceability Matrix",
  description:
    "How to connect SRS requirements to design, implementation, tests, and evidence with one traceability matrix.",
};

const exampleRows = [
  {
    requirement: "REQ-F-001",
    summary: "Officer records attendance for an event",
    design: "DES-003",
    implementation: "attendance-service",
    test: "TC-012",
    status: "Verified",
  },
  {
    requirement: "REQ-F-004",
    summary: "Duplicate check-ins are rejected",
    design: "DES-005",
    implementation: "attendance-service",
    test: "TC-018",
    status: "Verified",
  },
  {
    requirement: "REQ-N-002",
    summary: "Only officers can export attendance",
    design: "DES-008",
    implementation: "permission-guard",
    test: "TC-024",
    status: "Partial",
  },
];

const statuses = [
  { status: "Draft", meaning: "Requirement exists but is not approved." },
  { status: "Approved", meaning: "Requirement is baselined." },
  { status: "Designed", meaning: "A design element is linked." },
  { status: "Implemented", meaning: "Code exists and is reviewable." },
  { status: "Verified", meaning: "Test evidence exists and passes." },
  { status: "Deferred", meaning: "Explicitly moved out of this release." },
  { status: "Blocked", meaning: "Cannot proceed; reason recorded." },
];

export default function TraceabilityPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/standards" className="hover:text-foreground">
              Standards
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground/80" aria-current="page">
            Traceability
          </li>
        </ol>
      </nav>

      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          Requirements traceability
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Show how every feature in your SRS connects to a design part, your code, and a
          passing test:
        </p>
        <p className="border-primary/30 bg-secondary text-secondary-foreground mt-4 inline-block rounded-lg border px-4 py-2 font-mono text-sm font-bold">
          REQ-F-001 → DES-003 → TC-012 → RES-012
        </p>
      </div>

      <section className="mt-8" aria-labelledby="rules-heading">
        <h2 id="rules-heading" className="font-serif text-2xl font-semibold">
          Five rules that keep the matrix useful
        </h2>
        <ol className="border-border bg-card divide-border mt-4 divide-y rounded-2xl border">
          {[
            "Assign IDs before writing prose. IDs are stable; wording can change.",
            "Every approved requirement gets at least one design element.",
            "Every Must requirement gets at least one test case.",
            "Every executed test gets a result and an evidence link.",
            "Every scope change updates the matrix and the change log on the same day.",
          ].map((rule, index) => (
            <li key={rule} className="flex gap-3 px-4 py-3 text-sm leading-relaxed">
              <span className="text-primary font-mono text-xs font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              {rule}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10" aria-labelledby="example-heading">
        <h2 id="example-heading" className="font-serif text-2xl font-semibold">
          What a row looks like
        </h2>
        <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[52rem] border-collapse text-sm">
            <thead className="bg-muted/60">
              <tr>
                {[
                  "Requirement",
                  "Summary",
                  "Design",
                  "Implementation",
                  "Test",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exampleRows.map((row) => (
                <tr key={row.requirement} className="border-border border-t">
                  <td className="px-4 py-3 font-mono text-xs">{row.requirement}</td>
                  <td className="text-muted-foreground px-4 py-3">{row.summary}</td>
                  <td className="px-4 py-3 font-mono text-xs">{row.design}</td>
                  <td className="text-muted-foreground px-4 py-3">
                    {row.implementation}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{row.test}</td>
                  <td className="px-4 py-3">
                    <span className="border-border bg-muted rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-[0.08em] uppercase">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
          Add an evidence column when the matrix goes into your documentation: link the
          screenshot, log, or test report rather than describing it.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="status-heading">
        <h2 id="status-heading" className="font-serif text-2xl font-semibold">
          Status vocabulary
        </h2>
        <dl className="border-border bg-card divide-border mt-3 grid divide-y rounded-2xl border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {statuses.map((entry) => (
            <div
              key={entry.status}
              className="border-border flex items-baseline gap-3 border-b px-4 py-2.5 text-sm last:border-b-0"
            >
              <dt className="w-28 shrink-0 font-mono text-xs font-semibold uppercase">
                {entry.status}
              </dt>
              <dd className="text-muted-foreground text-xs leading-relaxed">
                {entry.meaning}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10" aria-labelledby="downloads-heading">
        <h2 id="downloads-heading" className="font-serif text-2xl font-semibold">
          See the working documents
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
          The traceability rows live inside the RAMSTONE STD; the change history lives
          inside the SRS. Open the PDFs to see how both are structured.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <a
            href="/reference/scc/ramstone-std.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-medium">Traceability in the STD</span>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                Executed test cases, results, and the requirement coverage matrix in the
                84-page RAMSTONE STD.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Open the STD PDF
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>
          <a
            href="/reference/scc/ramstone-srs.pdf"
            download
            className="group border-border bg-card hover:border-primary/30 flex items-start gap-3 rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <CheckCircle2 aria-hidden="true" className="size-5" />
            </span>
            <span className="flex-1">
              <span className="block font-medium">Document control in the SRS</span>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                Signature page, change history, and version log in the 56-page RAMSTONE
                SRS.
              </span>
              <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
                Open the SRS PDF
                <Download aria-hidden="true" className="size-3" />
              </span>
            </span>
          </a>
        </div>
      </section>

      <div className="border-border bg-muted/40 text-muted-foreground mt-10 rounded-2xl border p-5 text-sm leading-relaxed">
        <p>
          <span className="text-foreground font-medium">Next:</span> open the{" "}
          {standardsDocs.map((doc, index) => (
            <span key={doc.slug}>
              <Link
                href={`/standards/${doc.slug}`}
                className="text-primary font-medium hover:underline"
              >
                {doc.code}
              </Link>
              {index < standardsDocs.length - 2
                ? ", "
                : index === standardsDocs.length - 2
                  ? ", or "
                  : "."}
            </span>
          ))}{" "}
          guide to see how each document feeds the matrix.
        </p>
      </div>

      <div className="mt-6">
        <Link
          href="/standards"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Back to the standards track
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
