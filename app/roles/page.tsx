import type { Metadata } from "next";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Compass,
  Search,
  Smartphone,
  Target,
  Users,
  Wallet,
} from "lucide-react";

import { RoleIcon } from "@/components/content-icons";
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
    <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          Three hats, one project
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          One student may wear two hats on a small team, and that is normal—just assign a
          primary owner for every role so no document or test stays unowned.
        </p>
      </div>

      {/* PRIMARY ACTION FIRST: Pick Your Hat (3 Role Playbook Sheets) */}
      <section className="mt-8" aria-labelledby="choose-hat-heading">
        <h2 id="choose-hat-heading" className="font-display text-2xl font-extrabold">
          Pick your hat
        </h2>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {rolePlaybooks.map((role, idx) => (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className={
                "bindery-tab-slide group border-border bg-card hover:border-foreground focus-visible:ring-ring focus-visible:ring-offset-background flex h-full flex-col border border-t-4 p-5 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none " +
                (idx === 1 ? "border-t-coral" : "border-t-primary")
              }
            >
              <div className="flex items-center gap-3">
                <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
                  <RoleIcon role={role.slug} className="size-5" />
                </span>
                <div>
                  <h3 className="group-hover:text-primary font-serif text-xl font-semibold">
                    {role.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">{role.short}</p>
                </div>
              </div>
              <p className="text-muted-foreground mt-3 line-clamp-2 flex-1 text-sm leading-relaxed">
                {role.mission}
              </p>
              <ul className="border-border/70 mt-4 space-y-1.5 border-t pt-3">
                {role.owns.slice(0, 3).map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground flex items-start gap-2 text-xs leading-relaxed"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="text-primary mt-0.5 size-3.5 shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="discovery-heading">
        <div className="max-w-2xl">
          <h2
            id="discovery-heading"
            className="font-serif text-3xl font-semibold tracking-tight"
          >
            First, go client hunting
          </h2>
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            Five shared discovery steps before writing code. Expand any step for its
            interview checklist.
          </p>
        </div>

        <div className="mt-5 space-y-2.5">
          {discoveryStages.map((stage, index) => {
            const Icon = stageIcons[stage.id] ?? Compass;

            return (
              <details
                key={stage.id}
                open={index === 0}
                className="border-border bg-card group rounded-2xl border p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-lg font-semibold">
                        {index + 1}. {stage.title}
                      </span>
                      <span className="text-muted-foreground block text-xs">
                        {stage.summary}
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>

                <div className="border-border/70 mt-3.5 border-t pt-3.5">
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {stage.tasks.map((task) => (
                      <li
                        key={task}
                        className="text-muted-foreground flex items-start gap-2 text-xs leading-relaxed"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="text-primary mt-0.5 size-3.5 shrink-0"
                        />
                        {task}
                      </li>
                    ))}
                  </ul>
                  <p className="text-muted-foreground mt-2.5 text-xs">
                    <strong className="text-foreground">Ask next:</strong>{" "}
                    <span className="italic">&ldquo;{stage.followUp}&rdquo;</span>
                  </p>
                </div>
              </details>
            );
          })}
        </div>

        <details className="border-primary/25 bg-primary/5 group mt-4 rounded-2xl border p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-serif text-lg font-semibold">
              <Smartphone aria-hidden="true" className="text-primary size-4" />
              Worked example: {discoveryExample.title}
            </span>
            <ChevronDown className="text-muted-foreground size-4 transition-transform group-open:rotate-180" />
          </summary>
          <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
            {discoveryExample.scenario}
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {discoveryExample.decisions.map((decision) => {
              const Icon = decisionIcons[decision.label] ?? CheckCircle2;

              return (
                <div
                  key={decision.label}
                  className="border-border bg-card rounded-xl border p-3.5"
                >
                  <dt className="text-foreground flex items-center gap-1.5 text-xs font-semibold">
                    <Icon aria-hidden="true" className="text-primary size-3.5" />
                    {decision.label}
                  </dt>
                  <dd className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                    {decision.detail}
                  </dd>
                </div>
              );
            })}
          </dl>
        </details>
      </section>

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
