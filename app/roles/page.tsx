import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  FileText,
  Search,
  Smartphone,
  Target,
  Users,
  Wallet,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { discoveryExample, discoveryStages } from "@/content/discovery";
import { rolePlaybooks } from "@/content/roles";

const stageIcons: Record<string, LucideIcon> = {
  hunt: Compass,
  gather: Search,
  analyze: Users,
  "follow-up": CalendarClock,
  scope: Target,
};

const decisionIcons: Record<string, LucideIcon> = {
  Users,
  Devices: Smartphone,
  Budget: Wallet,
  "Cut line": Target,
};

export const metadata: Metadata = {
  title: "Role Playbooks",
  description:
    "Capstone playbooks for the project manager, developer, and QA engineer: client discovery, ownership, document responsibilities, phase focus, and handoffs.",
};

export default function RolesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <FileText aria-hidden="true" className="size-3" />
          Role playbooks
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Three hats, one project
        </h1>
        <p className="text-muted-foreground mt-3 text-base leading-relaxed">
          On a small capstone team, one person may wear two or three hats. That is normal.
          What matters is that every role has an owner, a set of documents they are
          accountable for, and clear handoffs. Before any of that, every team has the same
          first job: find a client and learn what they actually need.
        </p>
      </div>

      <section className="mt-12" aria-labelledby="discovery-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Badge variant="outline" className="gap-2">
              <Compass aria-hidden="true" className="size-3" />
              Start here
            </Badge>
            <h2
              id="discovery-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              First, go client hunting
            </h2>
          </div>
          <span className="text-muted-foreground text-xs">
            Five steps before the first line of code
          </span>
        </div>
        <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-relaxed">
          Each team has to find a client, gather the facts, and analyze the scope before
          committing to a build. The client is the source of the requirements; the feature
          list is only a proposal until the answers are written down.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {discoveryStages.map((stage, index) => {
            const Icon = stageIcons[stage.id] ?? Compass;

            return (
              <article
                key={stage.id}
                className="border-border bg-card flex flex-col rounded-2xl border p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-xl">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="text-muted-foreground font-mono text-[10px] tracking-[0.12em]">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold">{stage.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {stage.summary}
                </p>
                <ul className="mt-4 flex-1 space-y-2">
                  {stage.tasks.map((task) => (
                    <li
                      key={task}
                      className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="text-primary mt-0.5 size-3.5 shrink-0"
                      />
                      {task}
                    </li>
                  ))}
                </ul>
                <p className="border-border mt-4 border-t pt-3 text-xs leading-relaxed">
                  <span className="text-foreground font-medium">Ask next:</span>{" "}
                  <span className="text-muted-foreground italic">
                    &ldquo;{stage.followUp}&rdquo;
                  </span>
                </p>
              </article>
            );
          })}
        </div>

        <div className="border-primary/20 bg-primary/5 mt-4 rounded-2xl border p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Smartphone aria-hidden="true" className="text-primary size-4" />
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
              Worked example
            </p>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold">
            {discoveryExample.title}
          </h3>
          <p className="text-muted-foreground mt-1 max-w-3xl text-sm leading-relaxed">
            {discoveryExample.scenario}
          </p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {discoveryExample.decisions.map((decision) => {
              const Icon = decisionIcons[decision.label] ?? CheckCircle2;

              return (
                <div
                  key={decision.label}
                  className="border-border bg-card rounded-xl border p-4"
                >
                  <dt className="text-muted-foreground flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase">
                    <Icon aria-hidden="true" className="size-3" />
                    {decision.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed">{decision.detail}</dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="border-phase-defend/25 bg-phase-defend/5 mt-4 flex items-start gap-3 rounded-2xl border p-4 sm:p-5">
          <AlertTriangle
            aria-hidden="true"
            className="text-phase-defend mt-0.5 size-4 shrink-0"
          />
          <div>
            <p className="text-sm font-medium">Missing answers? Re-book the interview.</p>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Every interview should end with a follow-up question. If you missed a user,
              a device, or a signing authority, schedule another conversation. Building on
              a guessed requirement is how teams spend a semester on the wrong app.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-serif text-2xl font-semibold">
            What each hat does in discovery
          </h3>
          <p className="text-muted-foreground mt-1 max-w-2xl text-sm leading-relaxed">
            Every role goes client hunting. The questions change with the hat.
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {rolePlaybooks.map((role) => (
              <div
                key={role.slug}
                className="border-border bg-card flex flex-col rounded-2xl border p-5"
              >
                <div className="flex items-start gap-2.5">
                  <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-xl">
                    <RoleIcon role={role.slug} className="size-4" />
                  </span>
                  <div>
                    <h4 className="font-serif text-lg font-semibold">{role.name}</h4>
                    <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                      {role.discovery.focus}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 flex-1 space-y-2">
                  {role.discovery.tasks.map((task) => (
                    <li
                      key={task}
                      className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="text-primary mt-0.5 size-3.5 shrink-0"
                      />
                      {task}
                    </li>
                  ))}
                </ul>
                <p className="border-border mt-4 border-t pt-3 text-xs leading-relaxed">
                  <span className="text-foreground font-medium">Follow up:</span>{" "}
                  <span className="text-muted-foreground italic">
                    &ldquo;{role.discovery.followUp}&rdquo;
                  </span>
                </p>
                <Link
                  href={`/roles/${role.slug}`}
                  className="text-primary mt-3 inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                >
                  Open the playbook
                  <ArrowRight aria-hidden="true" className="size-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-12">
        <Badge variant="outline" className="gap-2">
          <Users aria-hidden="true" className="size-3" />
          Choose your hat
        </Badge>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          Then pick your hat
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
          Each playbook carries the discovery work, document responsibilities, phase
          focus, and handoffs for that role.
        </p>
      </div>

      <div className="border-border bg-muted/40 text-muted-foreground mt-6 rounded-2xl border p-4 text-sm leading-relaxed">
        <p className="flex items-start gap-2">
          <CheckCircle2
            aria-hidden="true"
            className="text-primary mt-0.5 size-4 shrink-0"
          />
          Assign an owner for each role even if the same person fills two. The point is
          not job titles; it is making sure no document, test, or decision is silently
          unowned.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {rolePlaybooks.map((role) => (
          <Link
            key={role.slug}
            href={`/roles/${role.slug}`}
            className="group border-border bg-card hover:border-primary/35 focus-visible:ring-ring focus-visible:ring-offset-background flex h-full flex-col rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <div className="flex items-center justify-between">
              <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                <RoleIcon role={role.slug} className="size-5" />
              </span>
              <span className="text-muted-foreground text-[10px] tracking-[0.12em] uppercase">
                {role.phaseFocus.length} phases
              </span>
            </div>
            <h2 className="group-hover:text-primary mt-4 font-serif text-2xl font-semibold">
              {role.name}
            </h2>
            <p className="text-muted-foreground mt-1 text-xs font-medium tracking-[0.1em] uppercase">
              {role.short}
            </p>
            <p className="text-muted-foreground mt-3 flex-1 text-sm leading-relaxed">
              {role.mission}
            </p>
            <ul className="border-border mt-4 space-y-1.5 border-t pt-4">
              {role.owns.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="text-muted-foreground flex items-start gap-2 text-xs leading-relaxed"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-3 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <span className="text-primary mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the playbook
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        ))}
      </div>

      <div className="border-border bg-muted/40 mt-10 flex flex-col gap-4 rounded-3xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-serif text-xl font-semibold">
            Working with SRS, SDD, STD, and SPMP?
          </h2>
          <p className="text-muted-foreground mt-1 max-w-xl text-sm leading-relaxed">
            Each role playbook links to the document responsibilities, review gates, and
            traceability work.
          </p>
        </div>
        <Button asChild variant="outline" className="shrink-0 rounded-full">
          <Link href="/standards">
            Open the standards track
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
