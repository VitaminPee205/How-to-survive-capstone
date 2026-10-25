"use client";

import Link from "next/link";
import { Download, Eye, GraduationCap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSchoolDocumentByStandard } from "@/content/school-documents";

export function SchoolDocumentCallout({ standardSlug }: { standardSlug: string }) {
  const doc = getSchoolDocumentByStandard(standardSlug, "scc");

  if (!doc) return null;

  return (
    <div className="border-border bg-card/60 mt-6 rounded-2xl border p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
            <GraduationCap aria-hidden="true" className="size-5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-primary font-mono text-xs font-semibold">
                RAMSTONE template
              </span>
              <Badge variant="outline" className="font-mono text-[10px]">
                {doc.schoolName} · BSIT
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                {doc.pages} pages · {doc.fileSize}
              </Badge>
            </div>
            <h3 className="mt-1 font-serif text-lg font-semibold">
              RAMSTONE — {doc.title} template
            </h3>
            <p className="text-muted-foreground mt-1 max-w-xl text-xs leading-relaxed sm:text-sm">
              The RAMSTONE {doc.code} template from Saint Columban College. Use it as a
              structural reference alongside your handbook.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <Button asChild size="sm" className="rounded-full">
            <a href={doc.file} download>
              <Download aria-hidden="true" className="size-3.5" />
              Download {doc.code} PDF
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
              <Link href="/scc/srs">SCC SRS Guide</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
