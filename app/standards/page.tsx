import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitBranch, ListChecks, ShieldCheck } from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { rolePlaybooks, roleBySlug } from "@/content/roles";
import { standardsDocs } from "@/content/standards";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Standards Track",
  description:
    "A practical guide to SRS, SDD, STD, SPMP, and requirements traceability for capstone teams following ISO/IEC/IEEE-style documentation.",
};

export default function StandardsPage() {
  return (
    <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          Documents your panel expects
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          What goes inside your SRS, SDD, STD, and SPMP, who writes each part, and what
          questions panels ask. Always follow your school&apos;s handbook if headings
          differ—or open the{" "}
          <Link href="/scc/srs" className="text-primary font-semibold hover:underline">
            SCC IT edition
          </Link>{" "}
          for the Saint Columban College BSIT format.
        </p>
      </div>

      <section className="mt-8" aria-labelledby="documents-heading">
        <h2
          id="documents-heading"
          className="font-display text-2xl font-extrabold tracking-tight"
        >
          The four core documents
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {standardsDocs.map((doc, idx) => {
            const accentCoral = idx % 2 === 1;
            return (
              <Link
                key={doc.slug}
                href={`/standards/${doc.slug}`}
                className={cn(
                  "bindery-tab-slide group border-border bg-card hover:border-foreground focus-visible:ring-ring focus-visible:ring-offset-background flex flex-col border border-t-4 p-5 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                  accentCoral ? "border-t-coral" : "border-t-primary",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <Badge variant={accentCoral ? "coral" : "secondary"}>
                    {doc.code}
                  </Badge>
                  <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-medium">
                    <RoleIcon role={doc.owner} className="size-3.5" />
                    {roleBySlug[doc.owner].name}
                  </span>
                </div>
                <h3 className="group-hover:text-primary mt-3 font-display text-xl leading-snug font-extrabold">
                  {doc.name}
                </h3>
                <p className="text-muted-foreground mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed">
                  {doc.purpose}
                </p>
                <div className="border-border text-muted-foreground mt-4 flex items-center justify-between border-t border-dashed pt-3 text-xs">
                  <span>
                    {doc.reviewGate.name} · {doc.reviewGate.exit.length} exit checks
                  </span>
                  <span className="font-mono text-[11px]">{doc.standard}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="traceability-heading">
        <Link
          href="/standards/traceability"
          className="group border-t-coral border-border bg-card hover:border-foreground flex flex-col gap-4 border border-t-4 p-5 transition-colors sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <span className="border-border bg-muted text-primary flex size-9 shrink-0 items-center justify-center rounded-lg border">
              <GitBranch aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2
                id="traceability-heading"
                className="font-display text-xl font-extrabold"
              >
                One chain, four documents (RTM)
              </h2>
              <p className="text-muted-foreground mt-1 text-sm">
                Show that every feature you promised was designed, built, and tested:{" "}
                <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs font-semibold">
                  REQ-F-001 → DES-003 → TC-012 → RES-012
                </code>
              </p>
            </div>
          </div>
          <span className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-bold">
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
            <h2 id="roles-heading" className="font-display text-2xl font-extrabold">
              Pick your role
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Assign a primary owner for every hat so nothing stays unowned.
            </p>
          </div>
          <Link
            href="/roles"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
          >
            Compare role playbooks
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="border-border bg-card divide-border mt-4 grid divide-y overflow-hidden rounded-xl border md:grid-cols-3 md:divide-x md:divide-y-0">
          {rolePlaybooks.map((role) => (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className="group hover:bg-muted/50 p-5 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <span className="border-border bg-muted text-primary flex size-8 items-center justify-center rounded-md border">
                  <RoleIcon role={role.slug} className="size-4" />
                </span>
                <div>
                  <h3 className="group-hover:text-primary font-display text-lg font-bold">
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

      <section className="border-t-primary border-border bg-card mt-10 flex flex-col gap-4 border border-t-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="border-border bg-muted text-primary flex size-10 shrink-0 items-center justify-center rounded-lg border">
            <ListChecks aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-extrabold">
              Need the starting documents?
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
              The standards templates include SRS, SDD, STD, SPMP, the RTM, and a document
              control log.
            </p>
          </div>
        </div>
        <Button asChild variant="outline" className="shrink-0">
          <Link href="/templates">
            Browse standards templates
            <ShieldCheck aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
