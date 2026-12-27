"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  Filter,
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
import { cn, formatDate } from "@/lib/utils";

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
      <div className="border-border-strong flex flex-col gap-3 border-b-2 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            RAMSTONE Document Specimens
          </h2>
          <p className="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-relaxed">
            Five real BSIT capstone PDFs (8 to 117 pages) showing the formatting, change
            history, and test evidence expected by SCC panels.
          </p>
        </div>
        <span className="text-primary font-mono text-xs font-bold">
          MOA · SRS · SDD · SPMP · STD
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground mr-1 flex items-center gap-1 font-mono text-xs font-bold uppercase">
            <Filter aria-hidden="true" className="size-3.5" />
            Term:
          </span>
          {[
            { label: "All", value: "all" as const },
            { label: "Term 1", value: 1 as const },
            { label: "Term 2", value: 2 as const },
          ].map((option) => (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => setTermFilter(option.value)}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
                termFilter === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-muted-foreground mr-1 font-mono text-xs font-bold uppercase">
            Role:
          </span>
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
                "cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors",
                roleFilter === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground hover:text-foreground",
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
              className="text-muted-foreground hover:text-foreground ml-1 cursor-pointer text-xs underline underline-offset-4"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredDocs.map((doc, idx) => (
          <DocumentCard key={doc.id} doc={doc} accentCoral={idx % 2 === 1} />
        ))}
      </div>

      {filteredDocs.length === 0 && (
        <div className="border-border bg-card mt-5 rounded-xl border border-dashed p-8 text-center">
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
            className="mt-3"
          >
            Show all 5 documents
          </Button>
        </div>
      )}
    </section>
  );
}

function DocumentCard({
  doc,
  accentCoral,
}: {
  doc: SchoolReferenceDocument;
  accentCoral: boolean;
}) {
  const role = roleBySlug[doc.owner];

  return (
    <article
      className={cn(
        "bindery-tab-slide border-border bg-card hover:border-foreground flex h-full flex-col justify-between border border-t-4 p-5",
        accentCoral ? "border-t-coral" : "border-t-primary",
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Badge variant={accentCoral ? "coral" : "secondary"}>{doc.code}</Badge>
            <span className="text-muted-foreground inline-flex items-center gap-1 font-medium">
              <RoleIcon role={doc.owner} className="size-3.5" />
              {role.name}
            </span>
          </div>
          <span className="text-muted-foreground font-mono font-semibold">
            {doc.pages}p · {doc.fileSize}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-extrabold">{doc.title}</h3>
        <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-relaxed">
          {doc.description}
        </p>

        {doc.note && (
          <p className="border-phase-document/35 bg-phase-document/8 text-foreground/90 mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed">
            {doc.note}
          </p>
        )}

        <p className="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
          <span className="inline-flex items-center gap-1">
            <Calendar aria-hidden="true" className="size-3.5" />
            <time dateTime={doc.updated}>Updated {formatDate(doc.updated)}</time>
          </span>
          {doc.documentDate && (
            <>
              <span aria-hidden="true">·</span>
              <span>Published {doc.documentDate}</span>
            </>
          )}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button asChild size="sm">
            <a href={doc.file} download>
              <Download aria-hidden="true" className="size-3.5" />
              Download PDF
            </a>
          </Button>

          <Button asChild variant="outline" size="sm">
            <a href={doc.file} target="_blank" rel="noopener noreferrer">
              <Eye aria-hidden="true" className="size-3.5" />
              Preview
            </a>
          </Button>

          {doc.code === "SRS" && (
            <Link
              href="/scc/srs"
              className="text-primary ml-1 inline-flex items-center gap-1 text-xs font-bold hover:underline"
            >
              SRS guide
              <ArrowRight aria-hidden="true" className="size-3" />
            </Link>
          )}

          {doc.relatedStandardSlug && doc.code !== "SRS" && (
            <Link
              href={`/standards/${doc.relatedStandardSlug}`}
              className="text-primary ml-1 inline-flex items-center gap-1 text-xs font-bold hover:underline"
            >
              {doc.code} standard
              <ArrowRight aria-hidden="true" className="size-3" />
            </Link>
          )}
        </div>
      </div>

      <details className="border-border group mt-4 border-t border-dashed pt-3">
        <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-semibold transition-colors">
          <span>
            What the panel evaluates ({doc.highlights.length}) · {doc.timing}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="size-3.5 transition-transform group-open:rotate-180"
          />
        </summary>
        <ul className="mt-2.5 space-y-1.5 text-xs">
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
      </details>
    </article>
  );
}
