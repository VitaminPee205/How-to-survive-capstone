import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  ListChecks,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { SchoolDocumentCallout } from "@/components/school-document-callout";
import { UseCaseDiagramSample } from "@/components/use-case-diagram-sample";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";
import { standardsDocs } from "@/content/standards";
import { getGuideBySlug } from "@/lib/content";
import { ROLES } from "@/lib/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return standardsDocs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = standardsDocs.find((item) => item.slug === slug);

  if (!doc) return {};

  return {
    title: `${doc.code} — ${doc.name}`,
    description: doc.purpose,
    keywords: doc.tags,
  };
}

export default function StandardDetailPage({ params }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Suspense fallback={<DetailSkeleton label="Loading standard" />}>
        <StandardContent params={params} />
      </Suspense>
    </div>
  );
}

async function StandardContent({ params }: PageProps) {
  const { slug } = await params;
  const doc = standardsDocs.find((item) => item.slug === slug);

  if (!doc) notFound();

  const owner = roleBySlug[doc.owner];
  const relatedGuides = doc.relatedGuides
    .map((guideSlug) => getGuideBySlug(guideSlug))
    .filter((guide): guide is NonNullable<typeof guide> => Boolean(guide));
  const otherDocs = standardsDocs.filter((item) => item.slug !== doc.slug);

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-xs">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/standards" className="hover:text-foreground">
              Standards
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground/80" aria-current="page">
            {doc.code}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
        <div className="min-w-0">
          <header className="border-border border-b pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="font-mono">
                {doc.code}
              </Badge>
              <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                <RoleIcon role={doc.owner} className="size-3.5" />
                Owned by {owner.name}
              </span>
            </div>

            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              {doc.name}
            </h1>
            <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-relaxed">
              {doc.purpose}
            </p>
            <p className="text-muted-foreground mt-4 text-xs">{doc.standard}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild className="rounded-full">
                <a href={doc.template} download>
                  <Download aria-hidden="true" className="size-4" />
                  Download {doc.code} example (PDF)
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href={`/roles/${doc.owner}`}>
                  <RoleIcon role={doc.owner} className="size-4" />
                  Read the {owner.name.toLowerCase()} playbook
                </Link>
              </Button>
            </div>

            <SchoolDocumentCallout standardSlug={doc.slug} />
          </header>

          {doc.slug === "srs" && (
            <section className="mt-8" aria-label="Use case diagram specimen and guide">
              <UseCaseDiagramSample />
            </section>
          )}

          <section className="mt-8" aria-labelledby="sections-heading">
            <h2 id="sections-heading" className="font-serif text-2xl font-semibold">
              What the document must contain
            </h2>
            <p className="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-relaxed">
              Adapt headings to your school&apos;s template; make sure every section
              answers a verifiable question.
            </p>
            <ol className="border-border bg-card divide-border mt-4 divide-y rounded-2xl border">
              {doc.sections.map((section, index) => (
                <li key={section.title} className="flex gap-3 px-4 py-3.5">
                  <span className="text-primary mt-0.5 shrink-0 font-mono text-xs font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{section.title}</h3>
                    <p className="text-muted-foreground mt-0.5 text-sm leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10" aria-labelledby="roles-heading">
            <h2 id="roles-heading" className="font-serif text-2xl font-semibold">
              Who does what
            </h2>
            <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[36rem] border-collapse text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Role
                    </th>
                    <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Responsibility
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROLES.map((roleId) => (
                    <tr key={roleId} className="border-border border-t align-top">
                      <td className="px-4 py-3">
                        <Link
                          href={`/roles/${roleId}`}
                          className="text-primary inline-flex items-center gap-1.5 font-medium hover:underline"
                        >
                          <RoleIcon role={roleId} className="size-3.5" />
                          {roleBySlug[roleId].name}
                        </Link>
                      </td>
                      <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                        {doc.responsibilities[roleId]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="gate-heading">
            <h2 id="gate-heading" className="font-serif text-2xl font-semibold">
              Review gate: {doc.reviewGate.name}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="border-border bg-card rounded-2xl border p-5">
                <h3 className="text-muted-foreground flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                  <ListChecks aria-hidden="true" className="size-3.5" />
                  Entry criteria
                </h3>
                <ul className="mt-3 space-y-2">
                  {doc.reviewGate.entry.map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="bg-muted-foreground mt-1.5 size-1.5 shrink-0 rounded-full"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-primary/25 bg-primary/5 rounded-2xl border p-5">
                <h3 className="text-primary flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase">
                  <CheckCircle2 aria-hidden="true" className="size-3.5" />
                  Exit criteria
                </h3>
                <ul className="mt-3 space-y-2">
                  {doc.reviewGate.exit.map((item) => (
                    <li
                      key={item}
                      className="text-foreground/85 flex items-start gap-2 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="text-primary mt-0.5 size-3.5 shrink-0"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="questions-heading">
            <details className="border-border bg-card group rounded-2xl border p-5" open>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <h2 id="questions-heading" className="font-serif text-2xl font-semibold">
                  Panel questions to prepare ({doc.panelQuestions.length})
                </h2>
                <ChevronDown className="text-muted-foreground size-5 transition-transform group-open:rotate-180" />
              </summary>
              <ol className="mt-4 grid gap-2 sm:grid-cols-2">
                {doc.panelQuestions.map((question, index) => (
                  <li
                    key={question}
                    className="border-border bg-background/60 flex gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed"
                  >
                    <span className="text-primary font-mono text-xs font-semibold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
            </details>
          </section>

          <p className="text-muted-foreground mt-6 text-xs leading-relaxed">
            Guidance only—when your capstone handbook requires different headings, the
            handbook wins.
          </p>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          {relatedGuides.length > 0 && (
            <div className="border-border bg-card rounded-2xl border p-4">
              <p className="text-muted-foreground text-xs font-semibold">
                Related guides
              </p>
              <ul className="mt-2.5 space-y-2">
                {relatedGuides.map((guide) => (
                  <li key={guide.slug}>
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="group hover:text-primary flex items-start justify-between gap-2 text-sm leading-snug"
                    >
                      <span>{guide.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="text-muted-foreground mt-0.5 size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-border bg-card rounded-2xl border p-4">
            <p className="text-muted-foreground text-xs font-semibold">Other standards</p>
            <ul className="mt-2.5 space-y-2">
              {otherDocs.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/standards/${item.slug}`}
                    className="hover:text-primary flex items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      <span className="text-muted-foreground font-mono text-xs">
                        {item.code}
                      </span>{" "}
                      {item.name}
                    </span>
                    <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/standards/traceability"
                  className="hover:text-primary flex items-center justify-between gap-2 text-sm"
                >
                  <span>Traceability matrix</span>
                  <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
