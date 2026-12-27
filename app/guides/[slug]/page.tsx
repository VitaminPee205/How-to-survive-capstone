import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";

import { BookmarkButton } from "@/components/bookmark-button";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { GuideCard } from "@/components/guide-card";
import { GuideFlow } from "@/components/guide-flow";
import { DesktopGuideToc, MobileGuideToc } from "@/components/guide-toc";
import { MdxContent } from "@/components/mdx/mdx-content";
import { PillarIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { phaseMeta } from "@/content/phases";
import { pillarMeta } from "@/content/pillars";
import {
  getAllGuides,
  getGuideBySlug,
  getGuideNeighbors,
  getRelatedGuides,
  toGuideSummary,
} from "@/lib/content";
import type { Phase } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const phaseTopBar: Record<Phase, string> = {
  plan: "border-t-phase-plan",
  build: "border-t-phase-build",
  document: "border-t-phase-document",
  defend: "border-t-phase-defend",
};

export function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.tags,
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default function GuidePage({ params }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-none px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Suspense fallback={<DetailSkeleton label="Loading guide" />}>
        <GuideContent params={params} />
      </Suspense>
    </div>
  );
}

async function GuideContent({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) notFound();

  const related = getRelatedGuides(guide, 3).map(toGuideSummary);
  const { previous, next } = getGuideNeighbors(guide.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updated,
    author: {
      "@type": "Organization",
      name: "Capstone Survival Guide",
    },
    publisher: {
      "@type": "Organization",
      name: "Capstone Survival Guide",
    },
    mainEntityOfPage: `/guides/${guide.slug}`,
    keywords: guide.tags.join(", "),
    articleSection: pillarMeta[guide.pillar].name,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 font-mono text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/guides" className="hover:text-foreground">
              Guides
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground truncate font-semibold" aria-current="page">
            {guide.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10">
        <div className="min-w-0">
          {/* Cleared Reading Sanctuary Sheet */}
          <article
            className={cn(
              "border-border bg-card border border-t-4 p-5 sm:p-8 lg:p-10",
              phaseTopBar[guide.phase],
            )}
          >
            <header className="border-border-strong border-b-2 pb-6">
              <h1 className="max-w-2xl font-display text-3xl leading-[1.06] font-black tracking-tight sm:text-4xl lg:text-[2.75rem]">
                {guide.title}
              </h1>

              <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed sm:text-lg">
                {guide.description}
              </p>

              <div className="border-border text-muted-foreground mt-5 flex flex-wrap items-center gap-2.5 border-t border-dashed pt-4 text-xs">
                <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <PillarIcon pillar={guide.pillar} className="text-primary size-3.5" />
                  {pillarMeta[guide.pillar].name}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock aria-hidden="true" className="size-3.5" />
                  {guide.readingTime} min read
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar aria-hidden="true" className="size-3.5" />
                  {formatDate(guide.updated)}
                </span>
                <BookmarkButton
                  slug={guide.slug}
                  title={guide.title}
                  className="ml-auto"
                />
              </div>
            </header>

            <MobileGuideToc headings={guide.headings} />

            <GuideFlow headings={guide.headings} phase={guide.phase} />

            <div className="prose mt-8">
              <MdxContent source={guide.content} />
            </div>
          </article>

          <nav
            aria-label="Guide navigation"
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/guides/${previous.slug}`}
                className="group border-border bg-card hover:border-foreground rounded-xl border p-4 transition-colors"
              >
                <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase">
                  <ArrowLeft aria-hidden="true" className="size-3" />
                  Previous Guide
                </span>
                <span className="group-hover:text-primary mt-1.5 block font-display text-base font-bold">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/guides/${next.slug}`}
                className="group border-border bg-card hover:border-foreground rounded-xl border p-4 text-right transition-colors"
              >
                <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase">
                  Next Guide
                  <ArrowRight aria-hidden="true" className="size-3" />
                </span>
                <span className="group-hover:text-primary mt-1.5 block font-display text-base font-bold">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-heading">
              <h2
                id="related-heading"
                className="font-display text-2xl font-extrabold tracking-tight"
              >
                Related guides
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((item) => (
                  <GuideCard key={item.slug} guide={item} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="hidden lg:block">
          <DesktopGuideToc headings={guide.headings} />
        </aside>
      </div>
    </>
  );
}
