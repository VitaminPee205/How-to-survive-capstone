import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import { getSchoolDocumentBySlug } from "@/content/school-documents";
import { standardsDocs } from "@/content/standards";
import { templates, templatesByCategory } from "@/content/templates";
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

      <div className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-2 font-mono">
            <FileText aria-hidden="true" className="size-3" />
            {templates.length} PDF Documents
          </Badge>
          <Badge variant="secondary" className="gap-1.5">
            <BookOpen aria-hidden="true" className="text-primary size-3" />
            Wired with Writing Guides
          </Badge>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Steal the structure
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Five PDF examples from an SCC BSIT capstone, paired with step-by-step writing
          guides, ISO/IEEE standards, and panel defense criteria so you know exactly how
          to author each one.
        </p>
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-8 rounded-2xl border p-5 text-sm leading-relaxed">
        <div className="flex items-start gap-3">
          <span className="bg-primary/10 text-primary mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl">
            <GraduationCap aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p>
              <strong className="text-foreground font-semibold">How to use them:</strong>{" "}
              Don&apos;t just copy-paste. Open the PDF as a structural reference, read the{" "}
              <strong className="text-foreground">wired writing guide</strong> to
              understand what panel reviewers look for, and adapt the headings to your
              school&apos;s handbook. The SRS follows the BSIT structure used by the Saint
              Columban College College of Computing Studies; explore the{" "}
              <Link href="/scc/srs" className="text-primary font-medium hover:underline">
                SCC IT edition
              </Link>{" "}
              and the{" "}
              <Link
                href="/standards/srs"
                className="text-primary font-medium hover:underline"
              >
                SRS standard
              </Link>
              , and the{" "}
              <Link href="/diagrams" className="text-primary font-medium hover:underline">
                diagram reference
              </Link>{" "}
              for notation, drawing steps, and the full diagram set.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {templatesByCategory
          .filter((group) => group.items.length > 0)
          .map((group) => (
            <section key={group.category} aria-labelledby={`cat-${group.category}`}>
              <div className="border-border flex items-end justify-between gap-3 border-b pb-3">
                <div className="flex items-center gap-2">
                  <h2
                    id={`cat-${group.category}`}
                    className="font-serif text-2xl font-semibold"
                  >
                    {group.category} Capstone Document Set
                  </h2>
                  <Badge variant="outline" className="font-mono text-xs">
                    RAMSTONE Specimen
                  </Badge>
                </div>
                <span className="text-muted-foreground text-xs">
                  {group.items.length}{" "}
                  {group.items.length === 1 ? "document" : "documents"}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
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
                      className="border-border bg-card hover:border-primary/35 flex h-full flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all hover:shadow-md"
                    >
                      <div>
                        {/* Card Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge
                              variant="outline"
                              className="font-mono text-xs font-bold tracking-wider"
                            >
                              {template.code ?? "PDF"} template
                            </Badge>
                            {ownerRole && schoolDoc && (
                              <Link
                                href={`/roles/${schoolDoc.owner}`}
                                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs transition-colors"
                              >
                                <RoleIcon role={schoolDoc.owner} className="size-3.5" />
                                Owned by {ownerRole.name}
                              </Link>
                            )}
                          </div>
                          {schoolDoc?.timing && (
                            <Badge
                              variant="secondary"
                              className="text-[11px] font-normal"
                            >
                              {schoolDoc.timing}
                            </Badge>
                          )}
                        </div>

                        {/* Title and Subtitle */}
                        <h3 className="mt-4 font-serif text-2xl font-semibold">
                          {template.title}
                        </h3>
                        {schoolDoc?.subtitle && (
                          <p className="text-primary mt-0.5 text-xs font-medium">
                            {schoolDoc.subtitle}
                          </p>
                        )}
                        <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
                          {template.description}
                        </p>

                        {/* What the panel evaluates (Highlights) */}
                        {schoolDoc?.highlights && schoolDoc.highlights.length > 0 && (
                          <div className="mt-4 space-y-1.5">
                            <p className="text-muted-foreground text-[11px] font-semibold tracking-wider uppercase">
                              What the panel evaluates:
                            </p>
                            <ul className="space-y-1 text-xs">
                              {schoolDoc.highlights.slice(0, 3).map((item, idx) => (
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
                        )}

                        {/* WIRED GUIDE SECTION */}
                        {primaryGuide && (
                          <div className="border-primary/25 bg-primary/5 mt-5 rounded-2xl border p-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-primary flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
                                <BookOpen className="size-3.5" />
                                Recommended Writing Guide
                              </span>
                              <span className="text-muted-foreground inline-flex items-center gap-1 font-mono text-[11px]">
                                <Clock className="size-3" />
                                {primaryGuide.readingTime} min read
                              </span>
                            </div>

                            <Link
                              href={`/guides/${primaryGuide.slug}`}
                              className="group mt-2 block"
                            >
                              <h4 className="group-hover:text-primary font-serif text-base leading-snug font-semibold transition-colors">
                                {primaryGuide.title}
                              </h4>
                              <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-relaxed">
                                {primaryGuide.description}
                              </p>
                              <span className="text-primary mt-2 inline-flex items-center gap-1 text-xs font-medium group-hover:underline">
                                Read the guide
                                <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </Link>

                            {/* Supplementary links (Standard, SCC guide, Traceability) */}
                            <div className="border-border/60 mt-3 flex flex-wrap items-center gap-2 border-t pt-2.5 text-xs">
                              {standardDoc && (
                                <Link
                                  href={`/standards/${standardDoc.slug}`}
                                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[11px] underline underline-offset-4"
                                >
                                  <Layers className="size-3" />
                                  {standardDoc.code} Standard
                                </Link>
                              )}
                              {template.schoolGuideUrl && (
                                <Link
                                  href={template.schoolGuideUrl}
                                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[11px] underline underline-offset-4"
                                >
                                  <Sparkles className="text-primary size-3" />
                                  SCC Guide
                                </Link>
                              )}
                              {template.code === "STD" && (
                                <Link
                                  href="/standards/traceability"
                                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[11px] underline underline-offset-4"
                                >
                                  <Layers className="size-3" />
                                  Traceability Matrix
                                </Link>
                              )}
                              {secondaryGuide && (
                                <Link
                                  href={`/guides/${secondaryGuide.slug}`}
                                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[11px] underline underline-offset-4"
                                >
                                  <ArrowUpRight className="size-3" />
                                  {secondaryGuide.title}
                                </Link>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="border-border mt-6 border-t pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-muted-foreground flex items-center gap-2 text-xs">
                            {schoolDoc && (
                              <>
                                <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
                                  {schoolDoc.pages} pages
                                </span>
                                <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
                                  {schoolDoc.fileSize}
                                </span>
                              </>
                            )}
                            <span className="bg-muted rounded-md px-2 py-0.5 font-mono text-[11px]">
                              {template.format}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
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
                              <Button
                                asChild
                                variant="ghost"
                                size="sm"
                                className="rounded-full text-xs"
                              >
                                <Link href={`/guides/${primaryGuide.slug}`}>
                                  Guide
                                  <ArrowRight aria-hidden="true" className="size-3" />
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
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
