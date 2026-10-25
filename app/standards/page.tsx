import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GitBranch,
  ListChecks,
  ShieldCheck,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { rolePlaybooks, roleBySlug } from "@/content/roles";
import { standardsDocs } from "@/content/standards";

export const metadata: Metadata = {
  title: "Standards Track",
  description:
    "A practical guide to SRS, SDD, STD, SPMP, and requirements traceability for capstone teams following ISO/IEC/IEEE-style documentation.",
};

export default function StandardsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <FileText aria-hidden="true" className="size-3" />
          Standards track
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Documents that survive an ISO review
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          If your program uses SRS, SDD, STD, and SPMP, this is the layer that turns
          experience-based advice into an auditable document set. Each page covers the
          required content, role ownership, review gate, and the questions a panel is
          likely to ask.
        </p>
      </div>

      <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground mt-6 rounded-2xl border p-4 text-sm leading-relaxed">
        <p>
          <span className="text-foreground font-medium">
            Use your school&apos;s template first.
          </span>{" "}
          Standards editions and required headings vary by program. These pages reference
          common ISO/IEC/IEEE structures, not a certified template. If your handbook gives
          a different format, follow the handbook.
        </p>
      </div>

      <div className="border-primary/25 bg-primary/5 text-muted-foreground mt-4 rounded-2xl border p-4 text-sm leading-relaxed">
        <p>
          <span className="text-foreground font-medium">
            At SCC and following the BSIT SRS?
          </span>{" "}
          The{" "}
          <Link href="/scc/srs" className="text-primary font-medium hover:underline">
            SCC IT edition
          </Link>{" "}
          mirrors the cover page, signature page, change history, preface, and use-case
          structure used by the College of Computing Studies. The pages below use the
          general ISO/IEC/IEEE structure.
        </p>
      </div>

      <section className="mt-10" aria-labelledby="documents-heading">
        <h2 id="documents-heading" className="font-serif text-2xl font-semibold">
          The four core documents
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {standardsDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/standards/${doc.slug}`}
              className="group border-border bg-card hover:border-primary/35 focus-visible:ring-ring focus-visible:ring-offset-background flex flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <div className="flex items-center justify-between gap-3">
                <Badge variant="outline" className="font-mono">
                  {doc.code}
                </Badge>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                  <RoleIcon role={doc.owner} className="size-3.5" />
                  {roleBySlug[doc.owner].name}
                </span>
              </div>
              <h3 className="group-hover:text-primary mt-3 font-serif text-xl leading-snug font-semibold">
                {doc.name}
              </h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                {doc.purpose}
              </p>
              <div className="border-border mt-4 flex items-center justify-between border-t pt-3">
                <span className="text-muted-foreground text-[11px]">{doc.standard}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="traceability-heading">
        <Link
          href="/standards/traceability"
          className="group border-primary/25 bg-primary/5 hover:border-primary/45 flex flex-col gap-4 rounded-2xl border p-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="bg-background text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <GitBranch aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 id="traceability-heading" className="font-serif text-xl font-semibold">
                One chain, four documents
              </h2>
              <p className="text-muted-foreground mt-1 max-w-2xl text-sm leading-relaxed">
                Every requirement should trace to a design element, a test case, and a
                result. The RTM is how you prove it.
              </p>
              <p className="text-foreground/80 mt-2 font-mono text-xs">
                REQ-F-001 → DES-003 → TC-012 → RES-012
              </p>
            </div>
          </div>
          <span className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium">
            Open traceability
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </section>

      <section className="mt-10" aria-labelledby="gates-heading">
        <h2 id="gates-heading" className="font-serif text-2xl font-semibold">
          Review gates
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
          Do not move to the next phase until the gate has evidence. A gate is not a
          meeting; it is a decision with entry and exit criteria.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {standardsDocs.map((doc) => (
            <div key={doc.slug} className="border-border bg-card rounded-2xl border p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="font-mono">
                  {doc.code}
                </Badge>
                <span className="text-muted-foreground text-[10px] tracking-[0.12em] uppercase">
                  {doc.reviewGate.exit.length} exit checks
                </span>
              </div>
              <h3 className="mt-3 text-sm font-semibold">{doc.reviewGate.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {doc.reviewGate.entry.slice(0, 2).map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground flex items-start gap-1.5 text-xs leading-relaxed"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-primary mt-0.5 size-3 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/standards/${doc.slug}`}
                className="text-primary mt-3 inline-flex items-center gap-1 text-xs font-medium hover:underline"
              >
                Full gate
                <ArrowRight aria-hidden="true" className="size-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="roles-heading">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="roles-heading" className="font-serif text-2xl font-semibold">
              Pick your role
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
              On a small team, one person may wear two hats. Assign an owner for each role
              anyway, so nothing is silently unowned.
            </p>
          </div>
          <Link
            href="/roles"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            Compare role playbooks
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {rolePlaybooks.map((role) => (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className="group border-border bg-card hover:border-primary/30 rounded-2xl border p-5 transition-colors"
            >
              <span className="bg-muted text-primary flex size-9 items-center justify-center rounded-xl">
                <RoleIcon role={role.slug} />
              </span>
              <h3 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                {role.name}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs font-medium">
                {role.short}
              </p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {role.mission}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-border bg-muted/40 mt-10 flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="bg-background text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
            <ListChecks aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="font-serif text-xl font-semibold">
              Need the starting documents?
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
              The standards templates include SRS, SDD, STD, SPMP, the RTM, and a document
              control log.
            </p>
          </div>
        </div>
        <Button asChild variant="outline" className="shrink-0 rounded-full">
          <Link href="/templates">
            Browse standards templates
            <ShieldCheck aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
