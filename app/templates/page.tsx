import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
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

export const metadata: Metadata = {
  title: "Templates & Writing Guides",
  description:
    "Downloadable PDF examples of the SCC BSIT document set (RAMSTONE MOA, SRS, SDD, SPMP, STD) wired with step-by-step writing guides, standards, and defense criteria.",
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground/80" aria-current="page">
            Templates &amp; Guides
          </li>
        </ol>
      </nav>

      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Steal the structure
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          Five real SCC BSIT capstone PDFs (RAMSTONE), paired with writing guides and
          review checks. Use them for structure and depth—always follow your own
          school&apos;s required headings (see the{" "}
          <Link href="/scc/srs" className="text-primary font-medium hover:underline">
            SCC SRS guide
          </Link>
          ,{" "}
          <Link href="/standards" className="text-primary font-medium hover:underline">
            ISO/IEEE standards
          </Link>
          , and{" "}
          <Link href="/diagrams" className="text-primary font-medium hover:underline">
            diagram reference
          </Link>
          ).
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
                  className="font-serif text-2xl font-semibold"
                >
                  {group.category} Capstone Document Set
                </h2>
                <span className="text-muted-foreground font-mono text-xs">
                  RAMSTONE · {group.items.length} PDFs
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
                {group.items.map((template) => {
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

                  return (
                    <article
                      key={template.slug}
                      className="border-border bg-card hover:border-primary/40 flex h-full flex-col justify-between rounded-2xl border p-5 transition-colors sm:p-6"
                    >
                      <div>
                        {/* Card Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className="font-mono text-xs font-bold"
                            >
                              {template.code ?? "PDF"}
                            </Badge>
                            {ownerRole && schoolDoc && (
                              <Link
                                href={`/roles/${schoolDoc.owner}`}
                                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                              >
                                <RoleIcon role={schoolDoc.owner} className="size-3.5" />
                                {ownerRole.name}
                              </Link>
                            )}
                          </div>
                          <span className="text-muted-foreground font-mono">
                            {schoolDoc
                              ? `${schoolDoc.pages}p · ${schoolDoc.fileSize}`
                              : template.format}
                          </span>
                        </div>

                        {/* Title and Description */}
                        <h3 className="mt-3 font-serif text-xl font-semibold sm:text-2xl">
                          {template.title}
                        </h3>
                        <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-relaxed">
                          {template.description}
                        </p>

                        {/* Primary Actions */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Button asChild size="sm" className="rounded-full text-xs">
                            <a href={template.file} download>
                              <Download aria-hidden="true" className="size-3.5" />
                              Download PDF
                            </a>
                          </Button>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="rounded-full text-xs"
                          >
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
                              className="text-primary ml-1 inline-flex items-center gap-1 text-xs font-medium hover:underline"
                            >
                              <BookOpen aria-hidden="true" className="size-3.5" />
                              Writing guide ({primaryGuide.readingTime}m)
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Progressive Disclosure: Panel Checks & Standards */}
                      {(schoolDoc?.highlights?.length ||
                        standardDoc ||
                        template.schoolGuideUrl ||
                        secondaryGuide) && (
                        <details className="border-border/70 group mt-4 border-t pt-3">
                          <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium transition-colors">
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
                                {schoolDoc.highlights.map((item, idx) => (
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
                            )}

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                              {standardDoc && (
                                <Link
                                  href={`/standards/${standardDoc.slug}`}
                                  className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
                                >
                                  <Layers className="size-3" />
                                  {standardDoc.code} Standard
                                </Link>
                              )}
                              {template.schoolGuideUrl && (
                                <Link
                                  href={template.schoolGuideUrl}
                                  className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
                                >
                                  <Sparkles className="size-3" />
                                  SCC SRS Guide
                                </Link>
                              )}
                              {template.code === "STD" && (
                                <Link
                                  href="/standards/traceability"
                                  className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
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

      {/* Bottom Roadmap & Standards Strip */}
      <div className="border-border bg-muted/40 mt-14 grid gap-4 rounded-3xl border p-6 sm:grid-cols-2 sm:items-center">
        <div>
          <h3 className="font-serif text-lg font-semibold">
            Want to know when to submit each document?
          </h3>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            The capstone roadmap maps each template to its academic term, review gates,
            and defense milestones.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <Button asChild variant="outline" className="rounded-full text-xs">
            <Link href="/standards">
              Browse Standards
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
          <Button asChild className="rounded-full text-xs">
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
