import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  ListChecks,
  Network,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sequence Diagram Reference",
  description:
    "How to make a UML sequence diagram for a capstone SDD: lifelines, activation bars, synchronous calls, return messages, alt/loop fragments, a sample SVG, and a defense checklist.",
  keywords: [
    "sequence diagram",
    "UML sequence diagram",
    "capstone",
    "SDD",
    "lifeline",
    "activation bar",
    "combined fragment",
    "message",
  ],
};

const diagramNav = [
  { label: "01 Use case", href: "/diagrams#use-case-diagram", current: false },
  { label: "02 Class", href: "/diagrams/class-diagram", current: false },
  { label: "03 Sequence", href: "/diagrams/sequence-diagram", current: true },
  { label: "04 Activity", href: "/diagrams#next-diagrams", current: false },
  { label: "05 Collaboration", href: "/diagrams#next-diagrams", current: false },
];

const notations = [
  {
    element: "Actor / Lifeline",
    notation: "Box (:ClassName) + vertical dashed line",
    meaning:
      "A participant (user, boundary, controller, entity, or external API) over time.",
    rule: "Match the exact class and actor names from your SRS and class diagram.",
  },
  {
    element: "Activation bar",
    notation: "Narrow vertical rectangle on the lifeline",
    meaning:
      "Shows when an object is actively executing a method or waiting for a reply.",
    rule: "Keep bars aligned with incoming calls and their matching return arrows.",
  },
  {
    element: "Synchronous message",
    notation: "Solid line with filled arrow (1: methodName())",
    meaning: "Caller sends a request and waits for a reply before moving on.",
    rule: "Number messages in order and use action names from your class diagram.",
  },
  {
    element: "Return message",
    notation: "Dashed line with open arrow",
    meaning: "Sends a result, confirmation, or error back to the caller.",
    rule: "Show returns when data comes back or when an error path matters.",
  },
  {
    element: "Condition / loop box",
    notation: "Frame labelled alt (if/else), opt (optional), or loop",
    meaning: "Shows branching paths, optional steps, or repeated actions.",
    rule: "Use alt for success vs. error paths (like payment approved vs. declined).",
  },
];

const steps = [
  {
    title: "Pick one high-value use case",
    detail:
      "Start with your core use cases (e.g., Place Order, Process Payment, Approve Request) rather than trivial login or CRUD screens.",
  },
  {
    title: "List the participants left to right",
    detail:
      "Start with the primary actor on the left, followed by UI/boundary, controller/service, entity/model, and external gateways on the right.",
  },
  {
    title: "Trace the happy path top to bottom",
    detail:
      "Walk through Section 3.2's main flow line by line and add numbered synchronous calls and return values.",
  },
  {
    title: "Add alt / loop frames for edge cases",
    detail:
      "Include at least one alternate flow (validation error, declined payment, unauthorized role) so the panel sees error handling.",
  },
  {
    title: "Cross-check against your class diagram",
    detail:
      "Every method you call on a lifeline should exist (or belong) on that class in your SDD class diagram.",
  },
];

const checklist = [
  "Every lifeline matches an actor in the SRS or a class in the SDD.",
  "Time strictly flows downward from step 1 to the end.",
  "Alternate / failure flows are modeled with alt frames and clear [guards].",
  "Method names match the operations on the class diagram.",
  "Figure has a number, caption, and clear scope (which use case it realizes).",
];

const mistakes = [
  "Trying to cram the entire system into a single unreadable sequence diagram.",
  "Drawing arrows upward in time or skipping activation bars on key calls.",
  "Inventing lifeline or method names that do not exist in the class diagram.",
  "Showing only the happy path with zero error or validation branches.",
];

const references = [
  {
    label: "GeeksforGeeks: UML Introduction & All Diagram Types",
    href: "https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/",
    note: "Overview of all structural and behavioral UML diagrams—useful when deciding which optional diagrams your SDD needs.",
  },
  {
    label: "GeeksforGeeks: Sequence Diagram",
    href: "https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-sequence-diagrams/",
    note: "Notation reference for lifelines, activation boxes, synchronous/asynchronous messages, and combined fragments.",
  },
];

export default function SequenceDiagramPage() {
  return (
    <div>
      <section className="border-border-strong bg-spine text-spine-foreground border-b-2">
        <div className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <h1 className="max-w-3xl font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Show how your classes talk
            <br />
            <span className="text-spine-accent">step by step.</span>
          </h1>
          <p className="text-spine-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
            A sequence diagram traces one use case over time: which actor starts it, which
            classes exchange messages, and what happens when a step succeeds or fails.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button
              asChild
              size="lg"
              className="bg-spine-accent text-spine-accent-foreground hover:bg-spine-accent/90"
            >
              <a href="#sample-diagram">
                Inspect sample &amp; notation
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="spine"
              size="lg"
              className="border-spine-border text-white hover:bg-white/10"
            >
              <Link href="/diagrams/class-diagram">
                <ArrowLeft aria-hidden="true" className="size-4" />
                02 · Class diagram
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-border bg-card border-b">
        <div className="mx-auto flex w-full max-w-none flex-wrap items-center gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
          <span className="text-muted-foreground mr-1 font-mono text-xs font-bold uppercase">
            Runbook:
          </span>
          {diagramNav.map((item) =>
            item.current ? (
              <span
                key={item.label}
                aria-current="page"
                className="bg-primary text-primary-foreground inline-flex items-center rounded-md px-3 py-1 font-mono text-xs font-bold"
              >
                {item.label}
              </span>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground inline-flex items-center rounded-md border px-3 py-1 font-mono text-xs font-semibold transition-colors"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      </section>

      <section
        id="sample-diagram"
        className="mx-auto w-full max-w-none scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Sequence diagram example
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Shows the <strong>Place Order &amp; Pay</strong> flow using the same
              CampusHub classes from the{" "}
              <Link
                href="/diagrams/class-diagram"
                className="text-primary font-medium hover:underline"
              >
                class diagram example
              </Link>
              .
            </p>
          </div>
          <a
            href="/diagrams/sequence-diagram-sample.svg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary inline-flex shrink-0 items-center gap-1 text-sm font-medium hover:underline"
          >
            Full-size SVG
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </div>

        <figure className="border-border bg-card mt-5 overflow-hidden rounded-2xl border">
          <div className="p-3 sm:p-4">
            <Image
              src="/diagrams/sequence-diagram-sample.svg"
              alt="Sample UML sequence diagram showing Student, OrderUI, OrderController, Order, and PaymentGateway exchanging numbered messages with an alt fragment for payment success and failure."
              width={1120}
              height={800}
              unoptimized
              className="h-auto w-full rounded-xl"
            />
          </div>
          <figcaption className="border-border text-muted-foreground border-t px-4 py-3 text-xs leading-relaxed">
            <strong className="text-foreground font-medium">Figure 1.</strong> Example
            sequence diagram for one use case. Replace participants and steps with your
            own SRS Section 3.2 flows.
          </figcaption>
        </figure>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Notation &amp; drawing steps
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Keep participant names consistent across your SRS, class diagram, and
              sequence diagrams.
            </p>
          </div>

          <div className="border-border mt-5 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[50rem] border-collapse text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {["Element", "Notation", "Meaning", "Rule"].map((heading) => (
                    <th
                      key={heading}
                      className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {notations.map((row) => (
                  <tr key={row.element} className="border-border border-t align-top">
                    <td className="px-4 py-3 font-medium">{row.element}</td>
                    <td className="text-muted-foreground px-4 py-3 font-mono text-xs leading-relaxed">
                      {row.notation}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                      {row.meaning}
                    </td>
                    <td className="px-4 py-3 leading-relaxed">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <details className="border-border bg-card group mt-5 rounded-2xl border p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
              <span className="font-serif text-xl font-semibold">
                Step-by-step drawing workflow ({steps.length} steps)
              </span>
              <ChevronDown className="text-muted-foreground size-5 transition-transform group-open:rotate-180" />
            </summary>
            <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="border-border bg-background/60 flex gap-3 rounded-xl border p-3.5"
                >
                  <span className="text-primary shrink-0 font-mono text-xs font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-none grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold">
            <ListChecks aria-hidden="true" className="text-primary size-5" />
            Defense-ready checklist
          </h2>
          <ul className="mt-4 space-y-2">
            {checklist.map((item) => (
              <li
                key={item}
                className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-4 shrink-0"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold">Common mistakes</h2>
          <ul className="border-border bg-card divide-border mt-4 divide-y rounded-2xl border">
            {mistakes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 px-4 py-2.5 text-sm leading-relaxed"
              >
                <span aria-hidden="true" className="text-destructive font-semibold">
                  ×
                </span>
                <span className="text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-border bg-card/40 border-t">
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="border-primary/25 bg-primary/5 mb-6 rounded-2xl border p-4 text-xs leading-relaxed">
            <strong className="text-foreground font-medium">
              Additional &amp; optional SDD diagrams:
            </strong>{" "}
            <span className="text-muted-foreground">
              Depending on your SDD template and adviser, you may also include state
              machine, component, deployment, or package diagrams. See{" "}
              <a
                href="https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                GeeksforGeeks: UML Introduction
              </a>{" "}
              for the full list of UML diagram types.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Link
              href="/standards/sdd"
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <FileText aria-hidden="true" className="text-primary size-5" />
              <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                SDD standard
              </h2>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                Where sequence diagrams sit in the SDD and how panels review them.
              </p>
            </Link>

            <a
              href="/reference/scc/ramstone-sdd.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <Download aria-hidden="true" className="text-primary size-5" />
              <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                SDD specimen · 135p PDF
              </h2>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                Real SDD with class, sequence, activity, and collaboration diagrams.
              </p>
            </a>

            <Link
              href="/guides/architecture-101-for-capstones"
              className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <Network aria-hidden="true" className="text-primary size-5" />
              <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                Architecture guide
              </h2>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                How sequence flows map to controllers, services, and database calls.
              </p>
            </Link>
          </div>

          <details className="border-border bg-card group mt-5 rounded-2xl border p-4">
            <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-2">
                <BookOpen aria-hidden="true" className="text-primary size-3.5" />
                UML references &amp; further reading ({references.length})
              </span>
              <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {references.map((reference) => (
                <li
                  key={reference.href}
                  className="border-border bg-background/60 rounded-xl border p-3 text-xs"
                >
                  <a
                    href={reference.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary inline-flex items-center gap-1 font-medium hover:underline"
                  >
                    {reference.label}
                    <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                  </a>
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    {reference.note}
                  </p>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </div>
  );
}
