"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  GitBranch,
  Info,
  Layers,
  Sparkles,
  Workflow,
  ZoomIn,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function UseCaseDiagramSample() {
  const [activeView, setActiveView] = useState<"svg" | "jpg">("svg");

  return (
    <div className="border-border bg-card/60 rounded-3xl border p-5 shadow-xs sm:p-7">
      {/* Header section */}
      <div className="border-border flex flex-col gap-3 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary gap-1.5 font-mono text-xs"
            >
              <Workflow aria-hidden="true" className="size-3.5" />
              ISO/IEC/IEEE 29148 Standard
            </Badge>
            <Badge variant="secondary" className="font-mono text-[10px]">
              Figure 2 Specimen
            </Badge>
          </div>
          <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Master Use Case Diagram Specimen &amp; Blueprint
          </h2>
          <p className="text-muted-foreground mt-1.5 max-w-2xl text-sm leading-relaxed">
            A comprehensive reference diagram demonstrating system boundary isolation,
            primary/secondary actors, mandatory{" "}
            <code className="text-primary font-mono font-semibold">
              &lt;&lt;include&gt;&gt;
            </code>{" "}
            flows, and conditional{" "}
            <code className="font-mono font-semibold text-amber-600 dark:text-amber-400">
              &lt;&lt;extend&gt;&gt;
            </code>{" "}
            branches ready for capstone defense.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:self-start">
          <div className="border-border bg-muted/60 flex items-center rounded-xl border p-1">
            <button
              type="button"
              onClick={() => setActiveView("svg")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeView === "svg"
                  ? "bg-card text-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sparkles className="text-primary size-3.5" />
              Vector Specimen (SVG)
            </button>
            <button
              type="button"
              onClick={() => setActiveView("jpg")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                activeView === "jpg"
                  ? "bg-card text-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Eye className="size-3.5 text-amber-500" />
              Rendered Specimen (JPG)
            </button>
          </div>
        </div>
      </div>

      {/* Diagram Viewer Area */}
      <div className="mt-6">
        <div className="border-border bg-muted/30 relative overflow-hidden rounded-2xl border p-2 sm:p-4">
          <div className="border-border/60 text-muted-foreground flex items-center justify-between border-b px-2 pb-3 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="inline-block size-2 animate-pulse rounded-full bg-emerald-500" />
              {activeView === "svg"
                ? "Vector SVG Specimen (Sharp & Scalable)"
                : "Rendered Specimen (Visual Overview Graphic)"}
            </span>
            <div className="flex items-center gap-2">
              <a
                href={
                  activeView === "svg"
                    ? "/diagrams/use-case-diagram-sample.svg"
                    : "/diagrams/use-case-diagram-sample.jpg"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground inline-flex items-center gap-1 font-mono text-[11px] underline underline-offset-4"
              >
                <ZoomIn className="size-3" />
                View Full Size
              </a>
            </div>
          </div>

          <div className="border-border/80 mt-3 flex min-h-[380px] items-center justify-center overflow-hidden rounded-xl border bg-white shadow-inner sm:min-h-[480px]">
            {activeView === "svg" ? (
              <div className="flex h-full w-full items-center justify-center p-2 sm:p-4">
                <Image
                  src="/diagrams/use-case-diagram-sample.svg"
                  alt="UML Use Case Diagram Specimen for CampusHub Ordering & Logistics"
                  width={1120}
                  height={720}
                  className="h-auto max-h-[640px] w-full object-contain"
                  priority
                />
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center p-2">
                <Image
                  src="/diagrams/use-case-diagram-sample.jpg"
                  alt="Rendered UML Use Case Diagram Illustration"
                  width={1200}
                  height={800}
                  className="h-auto max-h-[580px] w-full rounded-lg object-contain"
                />
              </div>
            )}
          </div>

          {/* Action Download Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
            <p className="text-muted-foreground text-xs">
              Based on the ISO/IEC/IEEE 29148 requirements baseline and GeeksforGeeks UML
              structural specifications.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full text-xs"
              >
                <a
                  href="/diagrams/use-case-diagram-sample.svg"
                  download="UML-Use-Case-Diagram-CampusHub.svg"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  Download Vector (.SVG)
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full text-xs"
              >
                <a
                  href="/diagrams/use-case-diagram-sample.jpg"
                  download="UML-Use-Case-Diagram-CampusHub.jpg"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  Download Graphic (.JPG)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Anatomy Callout Legend */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-border bg-card rounded-2xl border p-4">
          <div className="text-foreground flex items-center gap-2 text-xs font-semibold">
            <span className="flex size-6 items-center justify-center rounded-lg bg-slate-100 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              01
            </span>
            System Boundary
          </div>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
            The solid rectangle defines software boundary scope. Everything inside is
            authored by your team. All users and third-party APIs remain outside.
          </p>
        </div>

        <div className="border-border bg-card rounded-2xl border p-4">
          <div className="text-foreground flex items-center gap-2 text-xs font-semibold">
            <span className="flex size-6 items-center justify-center rounded-lg bg-blue-100 font-mono text-[11px] text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              02
            </span>
            Primary &amp; Secondary Actors
          </div>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
            Primary actor (<span className="text-foreground font-medium">Student</span>)
            initiates business value on the left. Supporting actors (
            <span className="text-foreground font-medium">Admin, Payment API</span>) are
            positioned on the right.
          </p>
        </div>

        <div className="border-border bg-card rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <span className="flex size-6 items-center justify-center rounded-lg bg-blue-100 font-mono text-[11px] text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              03
            </span>
            &lt;&lt;include&gt;&gt; (Mandatory)
          </div>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
            Arrow points{" "}
            <span className="text-foreground font-semibold">Base ➔ Included</span>. Base
            cannot complete without executing the included case (
            <code className="font-mono text-[11px]">Validate Cart</code>).
          </p>
        </div>

        <div className="border-border bg-card rounded-2xl border p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <span className="flex size-6 items-center justify-center rounded-lg bg-amber-100 font-mono text-[11px] text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              04
            </span>
            &lt;&lt;extend&gt;&gt; (Conditional)
          </div>
          <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
            Arrow points{" "}
            <span className="text-foreground font-semibold">Extension ➔ Base</span>.
            Executes only when an explicit condition occurs (
            <code className="font-mono text-[11px]">[Valid Voucher Code]</code>).
          </p>
        </div>
      </div>

      {/* Comprehensive "How to Diagram It" Educational Guide */}
      <div className="border-border mt-10 border-t pt-8">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            Step-by-Step Tutorial
          </Badge>
          <span className="text-muted-foreground text-xs">
            · Recommended for Capstone 1 Defenses
          </span>
        </div>
        <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight">
          How to Construct a Defense-Grade Use Case Diagram
        </h3>
        <p className="text-muted-foreground mt-1 max-w-2xl text-sm leading-relaxed">
          Follow this 5-step engineering standard to avoid panel objections, prevent CRUD
          explosion, and guarantee consistency across the SRS.
        </p>

        <div className="mt-6 space-y-5">
          {/* Step 1 */}
          <div className="border-border bg-card rounded-2xl border p-5">
            <div className="flex items-start gap-3">
              <span className="border-border bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold">
                1
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold">
                  Define the System Boundary (The Scope Box)
                </h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Draw a large rectangle on your canvas. Label the top edge with your
                  official capstone application name (e.g.,{" "}
                  <em>CampusHub Ordering &amp; Logistics Platform</em>).
                </p>
                <div className="bg-muted/60 text-muted-foreground mt-3 rounded-xl p-3.5 text-xs leading-relaxed">
                  <span className="text-foreground font-semibold">
                    Critical Panel Rule:
                  </span>{" "}
                  Everything inside the rectangle is software your team will write and
                  deploy. Everything outside is an external actor.{" "}
                  <span className="font-medium text-amber-600 dark:text-amber-400">
                    Never draw a user, mobile device, or external cloud gateway inside the
                    boundary box.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border-border bg-card rounded-2xl border p-5">
            <div className="flex items-start gap-3">
              <span className="border-border bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold">
                2
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold">
                  Identify and Place Primary &amp; Secondary Actors
                </h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Actors represent roles, not specific human individuals. An actor can be
                  a human role or an autonomous external system.
                </p>
                <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
                  <div className="border-border bg-background rounded-xl border p-3">
                    <span className="text-foreground block font-semibold">
                      Primary Actors (Place on Left):
                    </span>
                    <span className="text-muted-foreground mt-1 block">
                      The user who initiates value from the system (e.g.,{" "}
                      <code className="text-primary font-mono font-semibold">
                        Student
                      </code>
                      ,{" "}
                      <code className="text-primary font-mono font-semibold">
                        Customer
                      </code>
                      ,{" "}
                      <code className="text-primary font-mono font-semibold">Doctor</code>
                      ).
                    </span>
                  </div>
                  <div className="border-border bg-background rounded-xl border p-3">
                    <span className="text-foreground block font-semibold">
                      Secondary Actors (Place on Right):
                    </span>
                    <span className="text-muted-foreground mt-1 block">
                      Supporting systems, payment rails, or administrative monitors (e.g.,{" "}
                      <code className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        Payment Gateway API
                      </code>
                      ,{" "}
                      <code className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        SMS Dispatcher
                      </code>
                      ,{" "}
                      <code className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                        Administrator
                      </code>
                      ).
                    </span>
                  </div>
                </div>
                <div className="text-muted-foreground mt-3 text-xs">
                  <span className="text-foreground font-semibold">Defense Traps:</span>{" "}
                  Actors never connect directly to other actors. There must never be a
                  line drawn between Student and Admin.
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border-border bg-card rounded-2xl border p-5">
            <div className="flex items-start gap-3">
              <span className="border-border bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold">
                3
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold">
                  Identify and Name Use Cases (Active Verb + Noun)
                </h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Draw horizontal ovals inside the system boundary. Each oval represents
                  an autonomous business goal achievable by an actor.
                </p>
                <ul className="text-muted-foreground mt-2.5 space-y-1.5 text-xs">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-500" />
                    <span>
                      <strong className="text-foreground">Correct format:</strong>{" "}
                      Present-tense active verb + singular noun (e.g.,{" "}
                      <code className="text-foreground font-mono font-semibold">
                        Place Order
                      </code>
                      ,{" "}
                      <code className="text-foreground font-mono font-semibold">
                        Track Delivery
                      </code>
                      ,{" "}
                      <code className="text-foreground font-mono font-semibold">
                        Manage Inventory
                      </code>
                      ).
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <AlertTriangle className="size-3.5 shrink-0 text-amber-500" />
                    <span>
                      <strong className="text-foreground">Avoid CRUD explosion:</strong>{" "}
                      Do NOT create four separate ovals for &quot;Add Student&quot;,
                      &quot;Edit Student&quot;, &quot;Delete Student&quot;, and &quot;View
                      Student&quot;. Consolidate into{" "}
                      <code className="text-primary font-mono font-semibold">
                        Manage Student Records
                      </code>{" "}
                      unless distinct actors have split security permissions.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="border-border bg-card rounded-2xl border p-5">
            <div className="flex items-start gap-3">
              <span className="border-border bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold">
                4
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold">
                  Draw Solid Association Lines (No Arrowheads!)
                </h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  Connect each Actor to the Use Case they trigger or participate in using
                  a simple <strong className="text-foreground">solid line</strong>.
                </p>
                <div className="bg-muted/60 text-muted-foreground mt-3 rounded-xl p-3.5 text-xs leading-relaxed">
                  <span className="text-foreground font-semibold">
                    Fatal Panel Error:
                  </span>{" "}
                  In standard UML 2.5, association lines between an actor and a use case
                  do <strong className="text-foreground">NOT</strong> have arrows. Arrows
                  indicate directed dependency or flow, which violates standard
                  association semantics.
                </div>
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="border-border bg-card rounded-2xl border p-5">
            <div className="flex items-start gap-3">
              <span className="border-border bg-primary/10 text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold">
                5
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold">
                  Apply Advanced Relationships: &lt;&lt;include&gt;&gt; vs
                  &lt;&lt;extend&gt;&gt;
                </h4>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  This is the single most tested question during Capstone 1 title and
                  requirements defense. Understand the arrow direction and execution
                  necessity.
                </p>

                <div className="mt-4 grid gap-4 text-xs md:grid-cols-2">
                  {/* Include Card */}
                  <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
                    <div className="flex items-center gap-2 font-mono font-semibold text-blue-700 dark:text-blue-300">
                      <GitBranch className="size-4" />
                      &lt;&lt;include&gt;&gt; (Mandatory Sub-flow)
                    </div>
                    <ul className="text-muted-foreground mt-2.5 space-y-2 leading-relaxed">
                      <li>
                        <strong className="text-foreground">Execution:</strong>{" "}
                        Unconditional. Every single time the base use case runs, the
                        included case <strong className="text-foreground">MUST</strong>{" "}
                        run.
                      </li>
                      <li>
                        <strong className="text-foreground">Arrow Direction:</strong>{" "}
                        Dashed line with open arrowhead pointing{" "}
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          Base ➔ Included
                        </span>
                        .
                      </li>
                      <li>
                        <strong className="text-foreground">Sample Specimen:</strong>{" "}
                        <code className="text-foreground font-mono font-semibold">
                          Place Order
                        </code>{" "}
                        ➔{" "}
                        <code className="font-mono font-semibold text-blue-600">
                          &lt;&lt;include&gt;&gt;
                        </code>{" "}
                        ➔{" "}
                        <code className="text-foreground font-mono font-semibold">
                          Process Payment
                        </code>
                        . (You cannot complete an order without paying).
                      </li>
                    </ul>
                  </div>

                  {/* Extend Card */}
                  <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                    <div className="flex items-center gap-2 font-mono font-semibold text-amber-700 dark:text-amber-300">
                      <GitBranch className="size-4 rotate-180" />
                      &lt;&lt;extend&gt;&gt; (Optional / Conditional)
                    </div>
                    <ul className="text-muted-foreground mt-2.5 space-y-2 leading-relaxed">
                      <li>
                        <strong className="text-foreground">Execution:</strong>{" "}
                        Conditional. Runs{" "}
                        <strong className="text-foreground">ONLY</strong> when an
                        extension trigger condition occurs (e.g., student inputs a promo
                        code).
                      </li>
                      <li>
                        <strong className="text-foreground">Arrow Direction:</strong>{" "}
                        Dashed line pointing{" "}
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                          Extension ➔ Base
                        </span>
                        ! Points back to the base case.
                      </li>
                      <li>
                        <strong className="text-foreground">Sample Specimen:</strong>{" "}
                        <code className="text-foreground font-mono font-semibold">
                          Apply Promo Voucher
                        </code>{" "}
                        ➔{" "}
                        <code className="font-mono font-semibold text-amber-600">
                          &lt;&lt;extend&gt;&gt;
                        </code>{" "}
                        ➔{" "}
                        <code className="text-foreground font-mono font-semibold">
                          Place Order
                        </code>{" "}
                        <span className="text-muted-foreground font-mono text-[11px]">
                          [Condition: Valid code supplied]
                        </span>
                        .
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
                  <Info className="mt-0.5 size-4 shrink-0" />
                  <span>
                    <strong>Why students fail this in defense:</strong> Over 70% of
                    student groups draw the{" "}
                    <code className="font-mono font-semibold">
                      &lt;&lt;extend&gt;&gt;
                    </code>{" "}
                    arrow pointing from Base to Extension. UML 2.5 explicitly specifies
                    the arrow points towards the <em>Base</em> because the Base does not
                    know or depend upon the optional extension.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Downstream Traceability Cascade (The Ripple Effect) */}
      <div className="border-phase-design/30 bg-phase-design/5 mt-8 rounded-2xl border p-5">
        <div className="flex items-start gap-3">
          <span className="bg-phase-design/15 text-phase-design flex size-9 shrink-0 items-center justify-center rounded-xl">
            <Layers aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0">
            <h4 className="font-serif text-lg font-semibold">
              The Traceability Ripple Effect: Any Change in Use Cases Affects Every
              Document
            </h4>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed sm:text-sm">
              In capstone engineering, a Use Case is not merely a drawing—it is the
              foundational contractual boundary of your software. If a panelist requests
              adding, modifying, or removing a use case oval during defense, it initiates
              a cascading change across every document:
            </p>

            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-border bg-card rounded-xl border p-3">
                <span className="text-primary block font-mono font-semibold">
                  1. SRS (Requirements)
                </span>
                <span className="text-muted-foreground mt-1 block">
                  Updates Section 3.2 Use Case Specification (Sunny &amp; Rainy Paths,
                  Pre/Post conditions, and Actor RBAC).
                </span>
              </div>
              <div className="border-border bg-card rounded-xl border p-3">
                <span className="text-phase-design block font-mono font-semibold">
                  2. SDD (Architecture)
                </span>
                <span className="text-muted-foreground mt-1 block">
                  Updates Component Architecture, UML Sequence Diagrams, and Database ERD
                  tables and foreign keys.
                </span>
              </div>
              <div className="border-border bg-card rounded-xl border p-3">
                <span className="text-phase-build block font-mono font-semibold">
                  3. STD (Testing)
                </span>
                <span className="text-muted-foreground mt-1 block">
                  Updates Verification Test Cases (TC-01..n), Edge Case assertions, and
                  UAT acceptance test checklists.
                </span>
              </div>
              <div className="border-border bg-card rounded-xl border p-3">
                <span className="text-phase-document block font-mono font-semibold">
                  4. SPMP (Planning)
                </span>
                <span className="text-muted-foreground mt-1 block">
                  Updates WBS task work packages, Gantt chart milestone deadlines, risk
                  register, and resource burn rates.
                </span>
              </div>
            </div>

            <div className="border-border/60 mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
              <span className="text-muted-foreground">
                Always synchronize modifications in the Requirements Traceability Matrix
                (RTM).
              </span>
              <Button
                asChild
                variant="link"
                size="sm"
                className="text-primary h-auto p-0"
              >
                <Link
                  href="/standards/traceability"
                  className="inline-flex items-center gap-1"
                >
                  View Traceability Standard <ArrowRight className="size-3" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* GeeksforGeeks Citation & Defense Prep Callout */}
      <div className="border-border bg-muted/30 text-muted-foreground mt-6 flex flex-col gap-3 rounded-2xl border p-4 text-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <ExternalLink className="text-primary size-4 shrink-0" />
          <span>
            Curriculum reference verified against{" "}
            <a
              href="https://www.geeksforgeeks.org/system-design/use-case-diagram/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary font-medium underline underline-offset-4"
            >
              GeeksforGeeks System Design — Use Case Diagrams
            </a>
            .
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="h-8 rounded-full text-xs">
            <Link href="/guides/how-to-write-an-srs-and-use-cases">
              Read Complete SRS Guide <ArrowRight className="size-3" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
