"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  FileCheck,
  Filter,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import {
  sccReferenceDocuments,
  type SchoolReferenceDocument,
} from "@/content/school-documents";
import type { RoleId } from "@/lib/types";
import { cn } from "@/lib/utils";

type TermFilter = "all" | 1 | 2;
type RoleFilter = "all" | RoleId;

export function SccReferenceDocuments() {
  const [termFilter, setTermFilter] = useState<TermFilter>("all");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  const filteredDocs = useMemo(() => {
    return sccReferenceDocuments.filter((doc) => {
      if (termFilter !== "all" && doc.term !== termFilter) return false;
      if (roleFilter !== "all" && doc.owner !== roleFilter) return false;
      return true;
    });
  }, [termFilter, roleFilter]);

  const hasActiveFilters = termFilter !== "all" || roleFilter !== "all";

  return (
    <section id="ramstone-templates" className="scroll-mt-20">
      <div className="border-border bg-card/60 rounded-3xl border p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="gap-1.5 font-mono text-xs">
                <GraduationCap aria-hidden="true" className="size-3.5" />
                Saint Columban College · CCS BSIT
              </Badge>
              <Badge variant="outline" className="text-primary font-mono text-xs">
                Project RAMSTONE
              </Badge>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              RAMSTONE Document Templates
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
              The RAMSTONE document set for the capstone at Saint Columban College
              (College of Computing Studies). Use these 8 to 135-page documents as
              templates to see the depth, formatting, change history, and test evidence
              expected by your panel.
            </p>
          </div>

          <div className="border-border bg-background/80 flex flex-col gap-2 rounded-2xl border p-3 text-xs sm:w-auto">
            <div className="flex items-center gap-2 font-medium">
              <Sparkles aria-hidden="true" className="text-primary size-4" />
              <span>Complete 5-document set</span>
            </div>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              MOA · SRS · SDD · SPMP · STD
            </p>
          </div>
        </div>

        {/* Filter controls */}
        <div className="border-border mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
              <Filter aria-hidden="true" className="size-3.5" />
              Term:
            </span>
            {[
              { label: "All Terms", value: "all" as const },
              { label: "Capstone 1 (Term 1)", value: 1 as const },
              { label: "Capstone 2 (Term 2)", value: 2 as const },
            ].map((option) => (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => setTermFilter(option.value)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  termFilter === option.value
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground text-xs font-medium">Role:</span>
            {[
              { label: "All", value: "all" as const },
              { label: "PM", value: "project-manager" as const },
              { label: "Developer", value: "developer" as const },
              { label: "QA", value: "qa" as const },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRoleFilter(option.value)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  roleFilter === option.value
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setTermFilter("all");
                  setRoleFilter("all");
                }}
                className="text-muted-foreground hover:text-foreground text-xs underline underline-offset-4"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Templates list */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredDocs.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>

        {filteredDocs.length === 0 && (
          <div className="border-border bg-muted/20 mt-6 rounded-2xl border border-dashed p-8 text-center">
            <p className="text-muted-foreground text-sm">
              No documents match your current filter selection.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setTermFilter("all");
                setRoleFilter("all");
              }}
              className="mt-3 rounded-full"
            >
              Show all 5 documents
            </Button>
          </div>
        )}

        <div className="border-border bg-muted/30 text-muted-foreground mt-8 flex flex-col gap-2 rounded-2xl border p-4 text-xs leading-relaxed sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <FileCheck aria-hidden="true" className="text-primary size-4 shrink-0" />
            <span>
              All documents belong to the RAMSTONE capstone project at the SCC College of
              Computing Studies.
            </span>
          </div>
          <span className="font-mono text-[11px]">
            Saint Columban College · Pagadian City
          </span>
        </div>
      </div>
    </section>
  );
}

function DocumentCard({ doc }: { doc: SchoolReferenceDocument }) {
  const role = roleBySlug[doc.owner];

  return (
    <article className="border-border bg-card/90 hover:border-primary/40 flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition-all hover:shadow-md sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="font-mono text-xs font-bold tracking-wider"
            >
              {doc.code} template
            </Badge>
            <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
              <RoleIcon role={doc.owner} className="size-3.5" />
              {role.name}
            </span>
          </div>
          <Badge variant="secondary" className="text-[11px] font-normal">
            {doc.timing}
          </Badge>
        </div>

        <h3 className="mt-3 font-serif text-xl font-semibold sm:text-2xl">{doc.title}</h3>
        <p className="text-primary text-xs font-medium">{doc.subtitle}</p>

        <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
          {doc.description}
        </p>

        <div className="mt-4 space-y-1.5">
          <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
            What the panel evaluates:
          </p>
          <ul className="space-y-1 text-xs">
            {doc.highlights.map((item, idx) => (
              <li
                key={idx}
                className="text-muted-foreground flex items-start gap-2 leading-relaxed"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-3.5 shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-border mt-6 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
              {doc.pages} pages
            </span>
            <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
              {doc.fileSize}
            </span>
            <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
              PDF
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="sm" className="rounded-full">
              <a href={doc.file} download>
                <Download aria-hidden="true" className="size-3.5" />
                Download PDF
              </a>
            </Button>

            <Button asChild variant="outline" size="sm" className="rounded-full">
              <a href={doc.file} target="_blank" rel="noopener noreferrer">
                <Eye aria-hidden="true" className="size-3.5" />
                Preview
              </a>
            </Button>

            {doc.code === "SRS" && (
              <Button asChild variant="ghost" size="sm" className="rounded-full">
                <Link href="/scc/srs">
                  SRS guide
                  <ArrowRight aria-hidden="true" className="size-3" />
                </Link>
              </Button>
            )}

            {doc.relatedStandardSlug && doc.code !== "SRS" && (
              <Button asChild variant="ghost" size="sm" className="rounded-full">
                <Link href={`/standards/${doc.relatedStandardSlug}`}>
                  {doc.code} standard
                  <ArrowRight aria-hidden="true" className="size-3" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
