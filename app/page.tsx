import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  ListChecks,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { ContinueJourney } from "@/components/continue-journey";
import { GuideCard } from "@/components/guide-card";
import { PhaseCards } from "@/components/phase-cards";
import { SchoolEditionSections } from "@/components/school-edition-sections";
import { SchoolGeneralNote } from "@/components/school-general-note";
import { SchoolHero } from "@/components/school-hero";
import { Button } from "@/components/ui/button";
import { rolePlaybooks } from "@/content/roles";
import { standardsDocs } from "@/content/standards";
import {
  getAllGuides,
  getFeaturedGuides,
  getGuideStats,
  toGuideSummary,
} from "@/lib/content";
import type { GuideSummary } from "@/lib/types";

function SccHomeSection() {
  return (
    <section>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Built around the SRS your panel actually expects
          </h2>
          <p className="text-muted-foreground mt-2.5 max-w-xl text-sm leading-relaxed">
            Saint Columban College BSIT: cover and signature pages, change history,
            use-case requirements, and a filterable term timeline.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild className="rounded-full">
              <Link href="/scc">
                Open the SCC edition
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/scc/timeline">Filter the timeline</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            {
              href: "/scc/srs",
              title: "SCC SRS",
              copy: "Cover, signatures, change history, use cases",
              icon: FileText,
            },
            {
              href: "/scc/timeline",
              title: "Timeline filter",
              copy: "Filter by academic year, term, and document",
              icon: CalendarDays,
            },
            {
              href: "/templates",
              title: "Document set",
              copy: "MOA, SRS, SDD, SPMP, and STD specimens",
              icon: ListChecks,
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group border-border bg-card hover:border-primary/35 rounded-xl border p-4 transition-colors"
            >
              <item.icon aria-hidden="true" className="text-primary size-4" />
              <span className="group-hover:text-primary mt-2.5 block text-sm font-semibold">
                {item.title}
              </span>
              <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
                {item.copy}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function GeneralHomeSection() {
  return (
    <section>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Documents that make the work auditable
          </h2>
          <p className="text-muted-foreground mt-2.5 max-w-xl text-sm leading-relaxed">
            Start with the general SRS, SDD, STD, and SPMP structures, then adapt them to
            your school&apos;s handbook.
          </p>
          <SchoolGeneralNote />
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild className="rounded-full">
              <Link href="/standards">
                Open the general standards track
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/roles">Role playbooks</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {standardsDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/standards/${doc.slug}`}
              className="group border-border bg-card hover:border-primary/35 rounded-xl border p-4 transition-colors"
            >
              <span className="text-primary font-mono text-xs font-semibold">
                {doc.code}
              </span>
              <span className="group-hover:text-primary mt-1 block text-sm leading-snug font-medium">
                {doc.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function EssentialsSection({ freeApisGuide }: { freeApisGuide: GuideSummary }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Free tools, clear roles
          </h2>
          <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
            Pick a stack that fits a student budget and assign clear ownership before
            sprint one.
          </p>
        </div>
        <Link
          href="/roles"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Compare roles
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href={`/guides/${freeApisGuide.slug}`}
          className="group border-primary/25 bg-primary/5 hover:border-primary/45 flex h-full flex-col rounded-2xl border p-5 transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-4" />
            </span>
            <span className="text-muted-foreground inline-flex items-center gap-1 text-xs">
              <Clock aria-hidden="true" className="size-3" />
              {freeApisGuide.readingTime} min
            </span>
          </div>
          <h3 className="group-hover:text-primary mt-3.5 font-serif text-lg leading-snug font-semibold tracking-tight transition-colors">
            {freeApisGuide.title}
          </h3>
          <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-relaxed">
            {freeApisGuide.description}
          </p>
        </Link>

        {rolePlaybooks.map((role) => (
          <Link
            key={role.slug}
            href={`/roles/${role.slug}`}
            className="group border-border bg-card hover:border-primary/40 flex h-full flex-col rounded-2xl border p-5 transition-colors"
          >
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <RoleIcon role={role.slug} className="size-4" />
            </span>
            <h3 className="group-hover:text-primary mt-3.5 font-serif text-lg font-semibold transition-colors">
              {role.name}
            </h3>
            <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-relaxed">
              {role.short}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const guides = getAllGuides();
  const stats = getGuideStats();
  const featured = (
    getFeaturedGuides().length > 0 ? getFeaturedGuides() : guides.slice(0, 4)
  )
    .slice(0, 4)
    .map(toGuideSummary);
  const freeApisGuide = guides.find(
    (guide) => guide.slug === "free-apis-and-cheap-hosting",
  );

  const allSummaries = guides.map(toGuideSummary);

  return (
    <>
      <section className="border-border relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="paper-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60"
        />
        <SchoolHero guideCount={stats.guides} />
      </section>

      <ContinueJourney guides={allSummaries} />

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              How to build your capstone
            </h2>
            <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
              Pick the phase that matches your week and focus only on the next gate.
            </p>
          </div>
          <Link
            href="/roadmap"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            See the full roadmap
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-6">
          <PhaseCards />
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Read these first
            </h2>
            <Link
              href="/guides"
              className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
            >
              All {stats.guides} guides
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} showPillar={false} />
            ))}
          </div>
        </div>
      </section>

      {freeApisGuide && (
        <EssentialsSection freeApisGuide={toGuideSummary(freeApisGuide)} />
      )}

      <SchoolEditionSections scc={<SccHomeSection />} general={<GeneralHomeSection />} />

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="bg-phase-defend/10 text-phase-defend flex size-9 items-center justify-center rounded-xl">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold">How ready are you?</h2>
                  <p className="text-muted-foreground text-xs">
                    10 questions · 3 minutes · stays in browser
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                Quick self-check on scope, git, documentation, and defense habits, with a
                targeted reading list for your gaps.
              </p>
            </div>
            <div className="mt-5">
              <Button asChild size="sm" className="rounded-full">
                <Link href="/quiz">
                  Take the readiness quiz
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="border-border bg-muted/40 flex flex-col justify-between rounded-2xl border p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="bg-background text-primary flex size-9 items-center justify-center rounded-xl">
                  <FileText aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold">
                    Need the document examples?
                  </h2>
                  <p className="text-muted-foreground text-xs">
                    MOA, SRS, SDD, SPMP, and STD PDFs
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                Inspect a complete 5-document capstone specimen set paired with review
                criteria and writing guides.
              </p>
            </div>
            <div className="mt-5">
              <Button asChild variant="outline" size="sm" className="rounded-full">
                <Link href="/templates">
                  Browse templates
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
