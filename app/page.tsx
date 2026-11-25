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
import { phases } from "@/content/phases";
import { rolePlaybooks } from "@/content/roles";
import { standardsDocs } from "@/content/standards";
import { templates } from "@/content/templates";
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
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            SCC IT edition
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Built around the SRS your panel actually expects
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed">
            Saint Columban College BSIT: cover and signature pages, a real change history,
            use-case requirements, and a configurable timeline filter for the IT capstone
            flow.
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

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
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
              copy: "MOA, SRS, SDD, SPMP, and STD as PDFs",
              icon: ListChecks,
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group border-border bg-background/70 hover:border-primary/30 rounded-xl border p-4 transition-colors"
            >
              <item.icon aria-hidden="true" className="text-primary size-4" />
              <span className="group-hover:text-primary mt-3 block text-sm font-semibold">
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
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:px-8">
        <div>
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            General standards track
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Documents that make the work auditable
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed">
            Your school may use a different format. Start with the general SRS, SDD, STD,
            and SPMP structures, then adapt them to your handbook and adviser&apos;s
            instructions.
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

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {standardsDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/standards/${doc.slug}`}
              className="group border-border bg-background/70 hover:border-primary/30 rounded-xl border p-4 transition-colors"
            >
              <span className="text-primary font-mono text-[10px]">{doc.code}</span>
              <span className="group-hover:text-primary mt-1 block text-sm leading-snug font-medium">
                {doc.name}
              </span>
              <span className="text-muted-foreground mt-1 block text-[11px]">
                Open the structure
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
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            The essentials
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Free tools, clear roles
          </h2>
          <p className="text-muted-foreground mt-2 max-w-xl text-sm leading-relaxed">
            Two things every team needs before the first sprint: a stack that fits the
            team&apos;s budget, and a shared understanding of who owns what.
          </p>
        </div>
        <Link
          href="/guides/free-apis-and-cheap-hosting"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
        >
          Read the free API guide
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href={`/guides/${freeApisGuide.slug}`}
          className="group border-primary/25 bg-primary/5 hover:border-primary/40 flex h-full flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
              <ListChecks aria-hidden="true" className="size-4" />
            </span>
            <span className="text-muted-foreground inline-flex items-center gap-1 text-[11px]">
              <Clock aria-hidden="true" className="size-3" />
              {freeApisGuide.readingTime} min
            </span>
          </div>
          <p className="text-primary mt-4 text-[10px] font-semibold tracking-[0.16em] uppercase">
            Free tiers &amp; cheap hosting
          </p>
          <h3 className="group-hover:text-primary mt-1 font-serif text-xl leading-snug font-semibold tracking-tight transition-colors">
            {freeApisGuide.title}
          </h3>
          <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
            {freeApisGuide.description}
          </p>
          <div className="border-border text-muted-foreground mt-5 flex items-center justify-between border-t pt-3 text-xs">
            <span>Read the guide</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </div>
        </Link>

        {rolePlaybooks.map((role) => (
          <Link
            key={role.slug}
            href={`/roles/${role.slug}`}
            className="group border-border bg-card hover:border-primary/35 flex h-full flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
                <RoleIcon role={role.slug} className="size-4" />
              </span>
              <span className="text-muted-foreground text-[10px] font-medium tracking-[0.16em] uppercase">
                Role
              </span>
            </div>
            <h3 className="group-hover:text-primary mt-4 font-serif text-xl font-semibold transition-colors">
              {role.name}
            </h3>
            <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
              {role.short}
            </p>
            <div className="border-border text-muted-foreground mt-5 flex items-center justify-between border-t pt-3 text-xs">
              <span>Open the playbook</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </div>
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
        <SchoolHero
          guideCount={stats.guides}
          phaseCount={phases.length}
          templateCount={templates.length}
        />
      </section>

      <ContinueJourney guides={allSummaries} />

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              The build path
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              How to build your capstone
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl text-sm leading-relaxed">
              Four phases, one path. Pick the phase that matches your week and do the next
              thing — you do not need the whole plan today.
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

        <div className="mt-7">
          <PhaseCards />
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
                The essentials
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Read these first
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
            >
              All {stats.guides} guides
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="border-border bg-card rounded-3xl border p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="bg-phase-defend/10 text-phase-defend flex size-9 items-center justify-center rounded-xl">
                  <CheckCircle2 aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">How ready are you?</p>
                  <p className="text-muted-foreground text-xs">
                    10 questions · about 3 minutes
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                A quick self-check on scope, teamwork, git, documentation, and defense
                habits. You will get a score and a short reading list for the gaps.
              </p>
              <ul className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="text-primary size-3.5" />
                  No account or email required
                </li>
                <li className="flex items-center gap-2">
                  <Clock aria-hidden="true" className="text-primary size-3.5" />
                  Answers stay in this browser
                </li>
              </ul>
            </div>
            <Button asChild className="w-fit shrink-0 rounded-full">
              <Link href="/quiz">
                Take the readiness quiz
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="border-border bg-muted/40 flex flex-col gap-4 rounded-3xl border p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-3">
            <span className="bg-background text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold">
                Need the documents, not just the advice?
              </h2>
              <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
                Start with the proposal, team charter, and test plan. They cover the three
                places teams lose the most time.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="shrink-0 rounded-full">
            <Link href="/templates">
              Browse templates
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
