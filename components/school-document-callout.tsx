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
    <div className="border-t-coral border-border bg-card mt-6 border border-t-4 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="border-border bg-muted text-primary flex size-10 shrink-0 items-center justify-center rounded-lg border">
            <GraduationCap aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-extrabold">
              RAMSTONE — {doc.title} template
            </h3>
            <p className="text-muted-foreground mt-1 max-w-xl text-xs leading-relaxed sm:text-sm">
              The RAMSTONE {doc.code} template from Saint Columban College. Use it as a
              structural reference alongside your handbook.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="coral">{doc.schoolName} · BSIT</Badge>
              <Badge variant="outline">
                {doc.pages} pages · {doc.fileSize}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <Button asChild size="sm">
            <a href={doc.file} download>
              <Download aria-hidden="true" className="size-3.5" />
              Download {doc.code} PDF
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={doc.file} target="_blank" rel="noopener noreferrer">
              <Eye aria-hidden="true" className="size-3.5" />
              Preview
            </a>
          </Button>
          {doc.code === "SRS" && (
            <Button asChild variant="ghost" size="sm">
              <Link href="/scc/srs">SCC SRS Guide</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
