import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, ChevronDown, Clock, List } from "lucide-react";

import { BookmarkButton } from "@/components/bookmark-button";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { GuideCard } from "@/components/guide-card";
import { GuideFlow } from "@/components/guide-flow";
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
import { formatDate } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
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
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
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

      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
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
          <li className="text-foreground/80 truncate" aria-current="page">
            {guide.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-12">
        <div className="min-w-0">
          <header className="border-border border-b pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
              <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                <PillarIcon pillar={guide.pillar} className="size-3.5" />
                {pillarMeta[guide.pillar].name}
              </span>
            </div>

            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {guide.title}
            </h1>

            <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
              {guide.description}
            </p>

            <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="size-3.5" />
                Updated {formatDate(guide.updated)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden="true" className="size-3.5" />
                {guide.readingTime} min read
              </span>
              <span className="inline-flex items-center gap-1.5">
                <List aria-hidden="true" className="size-3.5" />
                {guide.headings.length} sections
              </span>
              <BookmarkButton slug={guide.slug} title={guide.title} className="ml-auto" />
            </div>

            {guide.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tags">
                {guide.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border-border bg-muted/50 text-muted-foreground rounded-full border px-2.5 py-0.5 text-[11px]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {guide.headings.length > 0 && (
            <details className="border-border bg-card mt-6 rounded-xl border p-4 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium">
                <span>On this page</span>
                <ChevronDown aria-hidden="true" className="size-4" />
              </summary>
              <ul className="mt-3 space-y-2 text-sm">
                {guide.headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? "pl-4" : undefined}
                  >
                    <a
                      href={`#${heading.id}`}
                      className="text-muted-foreground hover:text-foreground hover:underline"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <GuideFlow headings={guide.headings} phase={guide.phase} />

          <div className="prose mt-8 max-w-none">
            <MdxContent source={guide.content} />
          </div>

          <nav
            aria-label="Guide navigation"
            className="border-border mt-12 grid gap-3 border-t pt-6 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/guides/${previous.slug}`}
                className="group border-border bg-card hover:border-primary/30 rounded-2xl border p-4 transition-colors"
              >
                <span className="text-muted-foreground inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] uppercase">
                  <ArrowLeft aria-hidden="true" className="size-3" />
                  Previous
                </span>
                <span className="group-hover:text-primary mt-1.5 block font-serif text-base font-semibold">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/guides/${next.slug}`}
                className="group border-border bg-card hover:border-primary/30 rounded-2xl border p-4 text-right transition-colors"
              >
                <span className="text-muted-foreground inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.12em] uppercase">
                  Next
                  <ArrowRight aria-hidden="true" className="size-3" />
                </span>
                <span className="group-hover:text-primary mt-1.5 block font-serif text-base font-semibold">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-heading">
              <h2 id="related-heading" className="font-serif text-2xl font-semibold">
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
          <div className="sticky top-24">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
              On this page
            </p>
            <nav aria-label="Table of contents" className="mt-3">
              <ul className="border-border space-y-2 border-l pl-4 text-sm">
                {guide.headings.length === 0 && (
                  <li className="text-muted-foreground text-xs">
                    This guide has no sections yet.
                  </li>
                )}
                {guide.headings.map((heading) => (
                  <li
                    key={heading.id}
                    className={heading.level === 3 ? "pl-3" : undefined}
                  >
                    <a
                      href={`#${heading.id}`}
                      className="text-muted-foreground hover:text-foreground block transition-colors"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-border bg-muted/40 text-muted-foreground mt-6 rounded-xl border p-3 text-xs leading-relaxed">
              <p className="text-foreground font-medium">Keep it handy</p>
              <p className="mt-1">Saved guides stay in this browser.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
