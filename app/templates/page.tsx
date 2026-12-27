import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  Layers,
  Sparkles,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import { getSchoolDocumentBySlug } from "@/content/school-documents";
import { standardsDocs } from "@/content/standards";
import { templatesByCategory } from "@/content/templates";
import { getGuideBySlug } from "@/lib/content";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Templates & Writing Guides",
  description:
    "Downloadable PDF examples of the SCC BSIT document set (RAMSTONE MOA, SRS, SDD, SPMP, STD) wired with step-by-step writing guides, standards, and defense criteria.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground font-semibold" aria-current="page">
            Templates &amp; Guides
          </li>
        </ol>
      </nav>

      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          Capstone document examples
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Five real SCC BSIT capstone PDFs (RAMSTONE, AY 2025–2026), paired with writing
          guides and panel checklists. Use them to see how each document looks—always
          follow your own school&apos;s required headings (see the{" "}
          <Link href="/scc/srs" className="text-primary font-semibold hover:underline">
            SCC SRS guide
          </Link>
          ,{" "}
          <Link href="/standards" className="text-primary font-semibold hover:underline">
            ISO/IEEE standards
          </Link>
          , and{" "}
          <Link href="/diagrams" className="text-primary font-semibold hover:underline">
            diagram reference
          </Link>
          ).
        </p>
        <p className="border-phase-document/35 bg-phase-document/8 text-muted-foreground mt-4 max-w-2xl rounded-lg border px-4 py-3 text-xs leading-relaxed">
          <strong className="text-foreground font-semibold">Note:</strong> These
          templates are from AY 2025–2026 and can change depending on the instructor or
          adviser handling the capstone subject. Always confirm the current required
          format with whoever handles your class.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {templatesByCategory
          .filter((group) => group.items.length > 0)
          .map((group) => (
            <section key={group.category} aria-labelledby={`cat-${group.category}`}>
              <div className="border-border flex items-end justify-between gap-3 border-b pb-3">
                <h2
                  id={`cat-${group.category}`}
                  className="font-display text-2xl font-extrabold"
                >
                  {group.category} Capstone Document Set
                </h2>
                <span className="text-primary font-mono text-xs font-bold">
                  RAMSTONE · {group.items.length} PDFS
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
                {group.items.map((template, idx) => {
                  const schoolDoc = getSchoolDocumentBySlug(template.slug);
                  const primaryGuide = template.guideSlug
                    ? getGuideBySlug(template.guideSlug)
                    : null;
                  const secondaryGuide = template.secondaryGuideSlug
                    ? getGuideBySlug(template.secondaryGuideSlug)
                    : null;
                  const standardDoc = template.standardSlug
                    ? standardsDocs.find((s) => s.slug === template.standardSlug)
                    : null;
                  const ownerRole = schoolDoc?.owner ? roleBySlug[schoolDoc.owner] : null;
                  const accentCoral = idx % 2 === 1;

                  return (
                    <article
                      key={template.slug}
                      className={cn(
                        "bindery-tab-slide border-border bg-card hover:border-foreground flex h-full flex-col justify-between border border-t-4 p-5 sm:p-6",
                        accentCoral ? "border-t-coral" : "border-t-primary",
                      )}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <Badge variant={accentCoral ? "coral" : "secondary"}>
                              {template.code ?? "PDF"}
                            </Badge>
                            {ownerRole && schoolDoc && (
                              <Link
                                href={`/roles/${schoolDoc.owner}`}
                                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium transition-colors"
                              >
                                <RoleIcon role={schoolDoc.owner} className="size-3.5" />
                                {ownerRole.name}
                              </Link>
                            )}
                          </div>
                          <span className="text-muted-foreground font-mono font-semibold">
                            {schoolDoc
                              ? `${schoolDoc.pages}p · ${schoolDoc.fileSize}`
                              : template.format}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-extrabold sm:text-2xl">
                          {template.title}
                        </h3>
                        <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-relaxed">
                          {template.description}
                        </p>

                        {schoolDoc?.note && (
                          <p className="border-phase-document/35 bg-phase-document/8 text-foreground/90 mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed">
                            {schoolDoc.note}
                          </p>
                        )}

                        <p className="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                          <span className="inline-flex items-center gap-1">
                            <Calendar aria-hidden="true" className="size-3.5" />
                            <time dateTime={template.updated}>
                              Updated {formatDate(template.updated)}
                            </time>
                          </span>
                          {schoolDoc?.documentDate && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{schoolDoc.documentDate}</span>
                            </>
                          )}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Button asChild size="sm">
                            <a href={template.file} download>
                              <Download aria-hidden="true" className="size-3.5" />
                              Download PDF
                            </a>
                          </Button>
                          <Button asChild variant="outline" size="sm">
                            <a
                              href={template.file}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Eye aria-hidden="true" className="size-3.5" />
                              Preview
                            </a>
                          </Button>
                          {primaryGuide && (
                            <Link
                              href={`/guides/${primaryGuide.slug}`}
                              className="text-primary ml-1 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                            >
                              <BookOpen aria-hidden="true" className="size-3.5" />
                              Writing guide ({primaryGuide.readingTime}m)
                            </Link>
                          )}
                        </div>
                      </div>

                      {(schoolDoc?.highlights?.length ||
                        standardDoc ||
                        template.schoolGuideUrl ||
                        secondaryGuide) && (
                        <details className="border-border group mt-4 border-t border-dashed pt-3">
                          <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-semibold transition-colors">
                            <span>
                              Panel checks &amp; related standards
                              {schoolDoc?.timing ? ` · ${schoolDoc.timing}` : ""}
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className="size-3.5 transition-transform group-open:rotate-180"
                            />
                          </summary>

                          <div className="mt-3 space-y-3">
                            {schoolDoc?.highlights && schoolDoc.highlights.length > 0 && (
                              <ul className="space-y-1.5 text-xs">
                                {schoolDoc.highlights.map((item, hIdx) => (
                                  <li
                                    key={hIdx}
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
                            )}

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                              {standardDoc && (
                                <Link
                                  href={`/standards/${standardDoc.slug}`}
                                  className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                                >
                                  <Layers className="size-3" />
                                  {standardDoc.code} Standard
                                </Link>
                              )}
                              {template.schoolGuideUrl && (
                                <Link
                                  href={template.schoolGuideUrl}
                                  className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                                >
                                  <Sparkles className="size-3" />
                                  SCC SRS Guide
                                </Link>
                              )}
                              {template.code === "STD" && (
                                <Link
                                  href="/standards/traceability"
                                  className="text-primary inline-flex items-center gap-1 font-bold hover:underline"
                                >
                                  <Layers className="size-3" />
                                  Traceability Matrix
                                </Link>
                              )}
                              {secondaryGuide && (
                                <Link
                                  href={`/guides/${secondaryGuide.slug}`}
                                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline underline-offset-4"
                                >
                                  <ArrowUpRight className="size-3" />
                                  {secondaryGuide.title}
                                </Link>
                              )}
                            </div>
                          </div>
                        </details>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
      </div>

      <div className="border-t-primary border-border bg-card mt-14 grid gap-4 border border-t-4 p-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h3 className="font-display text-lg font-extrabold">
            Want to know when to submit each document?
          </h3>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            The capstone roadmap maps each template to its academic term, review gates,
            and defense milestones.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
          <Button asChild variant="outline" size="sm">
            <Link href="/standards">
              Browse Standards
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/roadmap">
              Open the Roadmap
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
