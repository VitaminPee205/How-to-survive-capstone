import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { ContinueJourney } from "@/components/continue-journey";
import { PhaseCards } from "@/components/phase-cards";
import { SchoolEditionSections } from "@/components/school-edition-sections";
import { SchoolGeneralNote } from "@/components/school-general-note";
import { SchoolHero } from "@/components/school-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import { pillarMeta } from "@/content/pillars";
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
    <section className="bg-spine border-border-strong text-spine-foreground border-y-2">
      <div className="mx-auto grid w-full max-w-none grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built around the SRS your panel actually expects
          </h2>
          <p className="text-spine-muted mt-3 max-w-xl text-sm leading-relaxed">
            Saint Columban College BSIT: cover and signature pages, change history,
            use-case requirements, and a filterable two-semester timeline.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button
              asChild
              className="bg-spine-accent text-spine-accent-foreground hover:bg-spine-accent/90"
            >
              <Link href="/scc">
                Open the SCC edition
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="spine"
              className="border-white/30 bg-spine-elevated text-white hover:border-white hover:bg-white/10"
            >
              <Link href="/scc/timeline">Filter the timeline</Link>
            </Button>
          </div>
        </div>

        <div className="border-spine-border bg-spine-elevated divide-spine-border divide-y rounded-xl border">
          {[
            {
              code: "SRS-SCC",
              href: "/scc/srs",
              title: "SCC SRS Structure",
              copy: "Cover, signatures, change history, and Section 3.2 use cases",
            },
            {
              code: "AY-TERM",
              href: "/scc/timeline",
              title: "Academic Timeline Filter",
              copy: "Filter deliverables by term, year level, and document owner",
            },
            {
              code: "5-PDFS",
              href: "/templates",
              title: "RAMSTONE Specimen Set",
              copy: "MOA, SRS, SDD (Roman footer), SPMP, and STD examples",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="bg-spine-accent text-spine-accent-foreground mt-0.5 shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-bold">
                  {item.code}
                </span>
                <div className="min-w-0">
                  <span className="block text-sm font-bold text-white group-hover:underline">
                    {item.title}
                  </span>
                  <span className="text-spine-muted mt-0.5 block text-xs leading-relaxed">
                    {item.copy}
                  </span>
                </div>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="text-spine-muted size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function GeneralHomeSection() {
  return (
    <section className="bg-spine border-border-strong text-spine-foreground border-y-2">
      <div className="mx-auto grid w-full max-w-none grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Documents your panel can verify
          </h2>
          <p className="text-spine-muted mt-3 max-w-xl text-sm leading-relaxed">
            Start with the general SRS, SDD, STD, and SPMP structures, then adapt them to
            your school&apos;s handbook.
          </p>
          <div className="[&>div]:border-spine-border [&>div]:bg-spine-elevated [&>div]:text-spine-muted [&_span.text-foreground]:text-white">
            <SchoolGeneralNote />
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button
              asChild
              className="bg-spine-accent text-spine-accent-foreground hover:bg-spine-accent/90"
            >
              <Link href="/standards">
                Open the general standards track
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="spine"
              className="border-white/30 bg-spine-elevated text-white hover:border-white hover:bg-white/10"
            >
              <Link href="/roles">Role playbooks</Link>
            </Button>
          </div>
        </div>

        <div className="border-spine-border bg-spine-elevated divide-spine-border divide-y rounded-xl border">
          {standardsDocs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/standards/${doc.slug}`}
              className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-white/[0.04]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="bg-spine-accent text-spine-accent-foreground shrink-0 rounded-sm px-2 py-0.5 font-mono text-xs font-bold">
                  {doc.code}
                </span>
                <span className="truncate text-sm font-bold text-white group-hover:underline">
                  {doc.name}
                </span>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="text-spine-muted size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function EssentialsSection({ freeApisGuide }: { freeApisGuide: GuideSummary }) {
  return (
    <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Free tools, clear roles
          </h2>
          <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
            Pick a stack that fits a student budget and assign primary document ownership
            before sprint one.
          </p>
        </div>
        <Link
          href="/roles"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
        >
          Compare roles
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Highlighted Budget Stack Slip */}
        <Link
          href={`/guides/${freeApisGuide.slug}`}
          className="border-t-primary border-border bg-secondary/60 hover:border-foreground group flex flex-col justify-between border border-t-4 p-6 transition-colors lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary">BUILD STACK</Badge>
              <span className="text-muted-foreground inline-flex items-center gap-1 font-mono text-xs">
                <Clock aria-hidden="true" className="size-3" />
                {freeApisGuide.readingTime} min
              </span>
            </div>
            <h3 className="group-hover:text-primary mt-4 font-display text-2xl leading-tight font-extrabold tracking-tight transition-colors">
              {freeApisGuide.title}
            </h3>
            <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
              {freeApisGuide.description}
            </p>
          </div>

          <span className="text-primary mt-6 inline-flex items-center gap-1.5 text-xs font-bold">
            Open stack guide
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>

        {/* Three-Role Ownership Ledger */}
        <div className="border-border bg-card divide-border divide-y rounded-xl border lg:col-span-7">
          {rolePlaybooks.map((role) => (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className="group hover:bg-muted/50 flex items-start justify-between gap-4 p-5 transition-colors"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <span className="border-border bg-muted text-primary mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-md border">
                  <RoleIcon role={role.slug} className="size-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="group-hover:text-primary font-display text-lg font-bold transition-colors">
                    {role.name}
                  </h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                    {role.short}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="text-muted-foreground group-hover:text-primary mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ))}
        </div>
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
      <ContinueJourney guides={allSummaries} />

      <section aria-label="Capstone Survival Guide overview">
        <SchoolHero guideCount={stats.guides} />
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              How to build your capstone
            </h2>
            <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
              Pull the phase tab that matches your week and focus only on the next defense
              gate.
            </p>
          </div>
          <Link
            href="/roadmap"
            className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
          >
            See the full roadmap
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="mt-7">
          <PhaseCards />
        </div>
      </section>

      {/* Cleared Reading Index Sheet */}
      <section className="border-border bg-muted/55 border-y">
        <div className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Read these first
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm">
                Four high-leverage guides set on a cleared reading sheet.
              </p>
            </div>
            <Link
              href="/guides"
              className="text-primary inline-flex items-center gap-1.5 text-sm font-bold hover:underline"
            >
              All {stats.guides} guides
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="border-border-strong bg-card divide-border mt-6 grid grid-cols-1 divide-y overflow-hidden rounded-xl border-2 md:grid-cols-2 md:divide-y-0">
            {featured.map((guide, idx) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={
                  "group hover:bg-muted/40 flex flex-col justify-between p-6 transition-colors " +
                  (idx % 2 === 0 ? "md:border-border md:border-r " : "") +
                  (idx < 2 ? "md:border-border md:border-b" : "")
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
                      <span className="text-muted-foreground font-mono text-xs">
                        {pillarMeta[guide.pillar].name}
                      </span>
                    </div>
                    <span className="text-muted-foreground inline-flex items-center gap-1 font-mono text-xs">
                      <Clock aria-hidden="true" className="size-3" />
                      {guide.readingTime} min
                    </span>
                  </div>

                  <h3 className="group-hover:text-primary mt-3 font-display text-xl leading-snug font-extrabold tracking-tight transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 line-clamp-2 text-sm leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <span className="text-primary mt-4 inline-flex items-center gap-1 text-xs font-bold">
                  Read guide
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {freeApisGuide && (
        <EssentialsSection freeApisGuide={toGuideSummary(freeApisGuide)} />
      )}

      <SchoolEditionSections scc={<SccHomeSection />} general={<GeneralHomeSection />} />

      {/* Closing Two-Up Diagnostic & Specimen Spread */}
      <section className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border-t-coral border-border bg-card flex flex-col justify-between border border-t-4 p-6 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  How ready are you?
                </h2>
                <span className="text-coral shrink-0 font-mono text-xs font-bold">
                  10 Q · 3 MIN
                </span>
              </div>
              <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
                Quick self-check on scope, Git workflow, chapter sync, and defense
                habits — scored locally in your browser with a targeted reading list for
                your gaps.
              </p>
            </div>

            <div className="mt-6">
              <Button asChild variant="coral">
                <Link href="/quiz">
                  Take the readiness quiz
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="border-t-primary border-border bg-card flex flex-col justify-between border border-t-4 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Need the document examples?
                </h2>
                <span className="text-primary font-mono text-xs font-bold">
                  MOA · SRS · SDD · SPMP · STD
                </span>
              </div>
              <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
                Inspect a complete 5-document BSIT capstone set (326 pages total) paired
                with panel evaluation criteria and writing guides.
              </p>
            </div>

            <div className="mt-6">
              <Button asChild variant="default">
                <Link href="/templates">
                  Browse templates
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
