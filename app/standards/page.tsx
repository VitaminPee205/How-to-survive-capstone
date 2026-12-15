import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitBranch, ListChecks, ShieldCheck } from "lucide-react";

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
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Documents that survive an ISO review
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Required sections, role ownership, review gates, and panel questions for SRS,
          SDD, STD, and SPMP. Always prioritize your school&apos;s handbook if headings
          differ—or open the{" "}
          <Link href="/scc/srs" className="text-primary font-medium hover:underline">
            SCC IT edition
          </Link>{" "}
          for the Saint Columban College BSIT format.
        </p>
      </div>

      <section className="mt-8" aria-labelledby="documents-heading">
        <h2 id="documents-heading" className="font-serif text-2xl font-semibold">
          The four core documents
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {standardsDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/standards/${doc.slug}`}
              className="group border-border bg-card hover:border-primary/40 focus-visible:ring-ring focus-visible:ring-offset-background flex flex-col rounded-2xl border p-5 transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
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
              <p className="text-muted-foreground mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed">
                {doc.purpose}
              </p>
              <div className="border-border/70 text-muted-foreground mt-4 flex items-center justify-between border-t pt-3 text-xs">
                <span>
                  {doc.reviewGate.name} · {doc.reviewGate.exit.length} exit checks
                </span>
                <span className="font-mono text-[11px]">{doc.standard}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="traceability-heading">
        <Link
          href="/standards/traceability"
          className="group border-primary/25 bg-primary/5 hover:border-primary/45 flex flex-col gap-4 rounded-2xl border p-5 transition-colors sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span className="bg-background text-primary flex size-9 shrink-0 items-center justify-center rounded-xl">
              <GitBranch aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 id="traceability-heading" className="font-serif text-xl font-semibold">
                One chain, four documents (RTM)
              </h2>
              <p className="text-muted-foreground mt-0.5 text-sm">
                Prove every requirement maps to design, test case, and verified result:{" "}
                <code className="text-foreground font-mono text-xs">
                  REQ-F-001 → DES-003 → TC-012 → RES-012
                </code>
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

      <section className="mt-10" aria-labelledby="roles-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="roles-heading" className="font-serif text-2xl font-semibold">
              Pick your role
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Assign a primary owner for every hat so nothing stays unowned.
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
              className="group border-border bg-card hover:border-primary/35 rounded-2xl border p-5 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-lg">
                  <RoleIcon role={role.slug} className="size-4" />
                </span>
                <div>
                  <h3 className="group-hover:text-primary font-serif text-lg font-semibold">
                    {role.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">{role.short}</p>
                </div>
              </div>
              <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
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
