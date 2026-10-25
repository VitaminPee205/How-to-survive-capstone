import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FileText,
  ListChecks,
} from "lucide-react";

import { PhaseIcon, RoleIcon } from "@/components/content-icons";
import { DetailSkeleton } from "@/components/detail-skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import { rolePlaybooks } from "@/content/roles";
import { standardBySlug, standardsDocs } from "@/content/standards";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return rolePlaybooks.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = rolePlaybooks.find((item) => item.slug === slug);

  if (!role) return {};

  return {
    title: `${role.name} Playbook`,
    description: role.mission,
  };
}

function touchpointMeta(docSlug: string) {
  if (docSlug === "traceability") {
    return {
      code: "RTM",
      name: "Requirements Traceability Matrix",
      href: "/standards/traceability",
    };
  }

  const doc = standardBySlug[docSlug as keyof typeof standardBySlug];
  return {
    code: doc.code,
    name: doc.name,
    href: `/standards/${doc.slug}`,
  };
}

export default function RoleDetailPage({ params }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Suspense fallback={<DetailSkeleton label="Loading role playbook" />}>
        <RoleContent params={params} />
      </Suspense>
    </div>
  );
}

async function RoleContent({ params }: PageProps) {
  const { slug } = await params;
  const role = rolePlaybooks.find((item) => item.slug === slug);

  if (!role) notFound();

  const otherRoles = rolePlaybooks.filter((item) => item.slug !== role.slug);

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
            <Link href="/roles" className="hover:text-foreground">
              Roles
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-foreground/80" aria-current="page">
            {role.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
        <div className="min-w-0">
          <header className="border-border border-b pb-8">
            <div className="flex items-center gap-3">
              <span className="border-primary/20 bg-primary/10 text-primary flex size-12 items-center justify-center rounded-2xl border">
                <RoleIcon role={role.slug} className="size-6" />
              </span>
              <div>
                <Badge variant="outline">Role playbook</Badge>
                <p className="text-muted-foreground mt-1 text-xs font-medium tracking-[0.1em] uppercase">
                  {role.short}
                </p>
              </div>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
              {role.name}
            </h1>
            <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-relaxed">
              {role.mission}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild className="rounded-full">
                <Link href="/standards">
                  <FileText aria-hidden="true" className="size-4" />
                  Open the standards track
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/templates">
                  <ListChecks aria-hidden="true" className="size-4" />
                  Browse templates
                </Link>
              </Button>
            </div>
          </header>

          {role.realityCheck && (
            <section className="mt-8" aria-labelledby="reality-heading">
              <div className="border-phase-defend/25 bg-phase-defend/5 rounded-2xl border p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    aria-hidden="true"
                    className="text-phase-defend mt-0.5 size-4 shrink-0"
                  />
                  <div>
                    <h2 id="reality-heading" className="font-serif text-xl font-semibold">
                      {role.realityCheck.title}
                    </h2>
                    <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                      {role.realityCheck.body}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="mt-8" aria-labelledby="discovery-heading">
            <div className="border-primary/20 bg-primary/5 rounded-2xl border p-5">
              <div className="flex items-center gap-2">
                <Compass aria-hidden="true" className="text-primary size-4" />
                <h2 id="discovery-heading" className="font-serif text-2xl font-semibold">
                  Before you build: discovery
                </h2>
              </div>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {role.discovery.focus}
              </p>
              <ul className="mt-4 space-y-2">
                {role.discovery.tasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-primary mt-0.5 size-3.5 shrink-0"
                    />
                    {task}
                  </li>
                ))}
              </ul>
              <p className="border-primary/15 mt-4 border-t pt-3 text-xs leading-relaxed">
                <span className="text-foreground font-medium">Follow-up question:</span>{" "}
                <span className="text-muted-foreground italic">
                  &ldquo;{role.discovery.followUp}&rdquo;
                </span>
              </p>
            </div>
          </section>

          <section className="mt-8" aria-labelledby="owns-heading">
            <h2 id="owns-heading" className="font-serif text-2xl font-semibold">
              What you own
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {role.owns.map((item) => (
                <li
                  key={item}
                  className="border-border bg-card flex items-start gap-2 rounded-xl border px-4 py-3 text-sm leading-relaxed"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-3.5 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {role.diagrams && role.diagrams.length > 0 && (
            <section className="mt-10" aria-labelledby="diagrams-heading">
              <h2 id="diagrams-heading" className="font-serif text-2xl font-semibold">
                Diagrams you own
              </h2>
              <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
                The panel will ask you to walk through these. Draw them before the code
                hardens, and keep them in sync with the implementation.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {role.diagrams.map((diagram) => (
                  <div
                    key={diagram.name}
                    className="border-border bg-card rounded-2xl border p-4"
                  >
                    <h3 className="text-sm font-semibold">{diagram.name}</h3>
                    <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                      {diagram.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10" aria-labelledby="documents-heading">
            <h2 id="documents-heading" className="font-serif text-2xl font-semibold">
              Where you touch the documents
            </h2>
            <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[38rem] border-collapse text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Document
                    </th>
                    <th className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Your responsibility
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {role.standards.map((touchpoint) => {
                    const meta = touchpointMeta(touchpoint.docSlug);
                    return (
                      <tr
                        key={touchpoint.docSlug}
                        className="border-border border-t align-top"
                      >
                        <td className="px-4 py-3">
                          <Link
                            href={meta.href}
                            className="text-primary inline-flex items-center gap-1.5 font-medium hover:underline"
                          >
                            <span className="font-mono text-xs">{meta.code}</span>
                            {meta.name}
                          </Link>
                        </td>
                        <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                          {touchpoint.responsibility}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="phase-heading">
            <h2 id="phase-heading" className="font-serif text-2xl font-semibold">
              Your focus by phase
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {role.phaseFocus.map((item) => (
                <div
                  key={item.phase}
                  className="border-border bg-card rounded-2xl border p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                      <PhaseIcon phase={item.phase} className="size-3.5" />
                      {phaseMeta[item.phase].name}
                    </span>
                    <Badge variant={item.phase}>0{phaseMeta[item.phase].order}</Badge>
                  </div>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                    {item.focus}
                  </p>
                  <p className="border-border mt-3 border-t pt-2 text-xs leading-relaxed">
                    <span className="text-foreground font-medium">Deliverable:</span>{" "}
                    {item.deliverable}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10" aria-labelledby="rhythm-heading">
            <h2 id="rhythm-heading" className="font-serif text-2xl font-semibold">
              Weekly rhythm
            </h2>
            <ol className="mt-4 space-y-2">
              {role.weeklyRhythm.map((item, index) => (
                <li
                  key={item}
                  className="border-border bg-card flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed"
                >
                  <span className="text-primary font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10" aria-labelledby="handoffs-heading">
            <h2 id="handoffs-heading" className="font-serif text-2xl font-semibold">
              Handoffs
            </h2>
            <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[38rem] border-collapse text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    {["From", "To", "Artifact"].map((heading) => (
                      <th
                        key={heading}
                        className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {role.handoffs.map((handoff) => (
                    <tr
                      key={`${handoff.from}-${handoff.to}`}
                      className="border-border border-t align-top"
                    >
                      <td className="text-muted-foreground px-4 py-3">{handoff.from}</td>
                      <td className="text-muted-foreground px-4 py-3">{handoff.to}</td>
                      <td className="px-4 py-3">{handoff.artifact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10" aria-labelledby="flags-heading">
            <h2 id="flags-heading" className="font-serif text-2xl font-semibold">
              Red flags
            </h2>
            <ul className="mt-4 space-y-2">
              {role.redFlags.map((item) => (
                <li
                  key={item}
                  className="border-phase-defend/20 bg-phase-defend/5 text-foreground/85 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm leading-relaxed"
                >
                  <AlertTriangle
                    aria-hidden="true"
                    className="text-phase-defend mt-0.5 size-3.5 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="border-border bg-card rounded-2xl border p-4">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
              Your documents
            </p>
            <ul className="mt-2 space-y-2">
              {standardsDocs.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    href={`/standards/${doc.slug}`}
                    className="hover:text-primary flex items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      <span className="text-muted-foreground font-mono text-[10px]">
                        {doc.code}
                      </span>{" "}
                      {doc.name}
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

          <div className="border-border bg-card rounded-2xl border p-4">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
              Other roles
            </p>
            <ul className="mt-2 space-y-2">
              {otherRoles.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/roles/${item.slug}`}
                    className="group hover:text-primary flex items-start justify-between gap-2 text-sm"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <RoleIcon role={item.slug} className="size-3.5" />
                      {item.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-muted-foreground mt-0.5 size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-border bg-muted/40 text-muted-foreground rounded-2xl border p-4 text-xs leading-relaxed">
            <p className="text-foreground font-medium">Small team?</p>
            <p className="mt-1">
              One person can own two roles, but write down the owner and backup for each
              area. Silent ownership is how documents and tests get forgotten.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
