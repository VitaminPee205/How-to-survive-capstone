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

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Class Diagram Reference",
  description:
    "How to make a UML class diagram for a capstone: choose per-use-case or system-wide scope, derive classes from use cases and data gathering, model attributes, operations, relationships, multiplicities, a sample SVG, a defense checklist, and references.",
  keywords: [
    "class diagram",
    "UML class diagram",
    "capstone",
    "SDD",
    "use case realization",
    "domain model",
    "association",
    "multiplicity",
    "composition",
    "generalization",
  ],
};

const diagramNav = [
  { label: "01 Use case", href: "/diagrams#use-case-diagram", current: false },
  { label: "02 Class", href: "/diagrams/class-diagram", current: true },
  { label: "03 Sequence", href: "/diagrams/sequence-diagram", current: false },
  { label: "04 Activity", href: "/diagrams#next-diagrams", current: false },
  { label: "05 Collaboration", href: "/diagrams#next-diagrams", current: false },
];

const scopeOptions = [
  {
    badge: "Option A",
    title: "One class diagram per use case",
    trigger:
      "Your instructor says “draw the class diagram for Place Order” or “one class diagram per use case.”",
    detail:
      "Show only the classes that participate in that use case or flow, plus the relationships needed to complete it. This is a use-case realization, not the whole system.",
    example:
      "For Place Order, Student, Order, OrderItem, and MenuItem are enough. Leave out Administrator and Payment if that flow never touches them.",
  },
  {
    badge: "Option B",
    title: "One class diagram for the whole system",
    trigger:
      "Your instructor says “the class diagram” or “domain model” without naming a use case.",
    detail:
      "Show the entities shared across all use cases in one diagram, deduplicated. This is the usual SDD class diagram and the sample on this page.",
    example:
      "Show every persistent entity and the important relationships, but keep operations meaningful instead of listing getters and setters.",
  },
  {
    badge: "Option C",
    title: "A domain model not tied to a use case",
    trigger:
      "Your instructor asks for a data or domain view, or accepts a class diagram as a conceptual ERD.",
    detail:
      "Focus on the business nouns, their attributes, and how they relate. It may be requested without operations, controllers, or UI classes.",
    example:
      "If it is a pure domain model, do not force controllers or boundary classes into it unless the instruction asks for them.",
  },
];

const notations = [
  {
    element: "Class",
    notation: "Rectangle with three compartments: name, attributes, operations",
    meaning: "A type in the domain with data and behavior.",
    rule: "Singular PascalCase. One class per concept, not one per screen.",
  },
  {
    element: "Attribute",
    notation: "- name: Type",
    meaning: "Data an object holds.",
    rule: "Type every attribute and use the visibility mark your instructor requires.",
  },
  {
    element: "Operation",
    notation: "+ method(param: Type): ReturnType",
    meaning: "Behavior the object is responsible for.",
    rule: "Verb first. Do not list every SQL query or every getter and setter.",
  },
  {
    element: "Visibility",
    notation: "+ public   - private   # protected   ~ package",
    meaning: "Who can see the member.",
    rule: "Private attributes and public operations are the safe default.",
  },
  {
    element: "Association",
    notation: "Solid line between classes",
    meaning: "A structural relationship between instances.",
    rule: "Put a multiplicity at both ends; an unlabeled line is incomplete.",
  },
  {
    element: "Multiplicity",
    notation: "1, 0..1, 1..*, 0..*",
    meaning: "How many objects participate on each side.",
    rule: "Read it from the opposite class: one Order has many OrderItems.",
  },
  {
    element: "Aggregation",
    notation: "Hollow diamond on the whole end",
    meaning: "A weak whole-part relationship; parts can outlive the whole.",
    rule: "The diamond sits on the container, not on the part.",
  },
  {
    element: "Composition",
    notation: "Filled diamond on the whole end",
    meaning: "A strong whole-part relationship; parts belong to the whole.",
    rule: "Use only when the part cannot exist without the whole. Order -> OrderItem is a common case.",
  },
  {
    element: "Generalization",
    notation: "Solid line with a hollow triangle pointing to the parent",
    meaning: "An is-a inheritance relationship.",
    rule: "Student is a User. Do not use it for classes that are merely similar or share a few fields.",
  },
  {
    element: "Dependency",
    notation: "Dashed arrow pointing to the used class",
    meaning: "One class uses another without owning it.",
    rule: "Good for interfaces, services, and external gateways. Not for a persistent relationship.",
  },
  {
    element: "Interface / abstract class",
    notation: "<<interface>> or <<abstract>> with an italic name",
    meaning: "A contract, or a class that cannot be instantiated.",
    rule: "Use it when the design depends on a boundary such as PaymentGateway instead of a concrete vendor.",
  },
];

const useCaseMap = [
  {
    useCase: "Register / Log In",
    classes: "User, Account, Role",
    lookFor:
      "Credentials, role, and audit fields. Do not create a class for every button.",
  },
  {
    useCase: "Place Order",
    classes: "Student, Order, OrderItem, MenuItem",
    lookFor:
      "Who places it, what it contains, quantities, and the price snapshot at order time.",
  },
  {
    useCase: "Process Payment",
    classes: "Payment, PaymentGateway, Receipt",
    lookFor: "Method, amount, status, transaction reference, and failure reason.",
  },
  {
    useCase: "Manage Menu",
    classes: "Administrator, MenuItem, Category",
    lookFor: "The data that changes, not every click on the administrator screen.",
  },
  {
    useCase: "Generate Sales Report",
    classes: "Order, Payment, Report",
    lookFor:
      "Stored data versus calculated data; a report may be a query, not a persisted class.",
  },
];

const steps = [
  {
    title: "Start from the signed-off use case diagram",
    detail:
      "Pick the use cases you are modeling. Each Section 3.2 specification gives you the actors, the data, and the nouns the system must remember.",
  },
  {
    title: "Confirm the scope with your instructor",
    detail:
      "Ask whether they want one class diagram for the whole system or one per use case. Write the answer down in the SDD so the panel can see the rule you followed.",
  },
  {
    title: "Harvest the nouns",
    detail:
      "Read the use cases, SRS glossary, data dictionary, and interview notes. Collect the people, documents, records, and events the system stores or tracks.",
  },
  {
    title: "Cut duplicates and non-classes",
    detail:
      "Merge synonyms. Drop attributes, UI widgets, and actions that only look like classes. If a noun has no identity or data of its own, it is probably an attribute.",
  },
  {
    title: "Name and type the attributes",
    detail:
      "Use singular PascalCase for classes and camelCase for attributes. Add visibility and types. Only include data you actually collect; do not invent fields to look complete.",
  },
  {
    title: "Assign real operations",
    detail:
      "Give each class the behavior it owns, named verb-first. Keep controller logic, SQL queries, and getters and setters out unless your instructor requires them.",
  },
  {
    title: "Draw relationships and multiplicities",
    detail:
      "Choose association, aggregation, composition, generalization, or dependency deliberately. Put a multiplicity at both ends and make the diamond or triangle sit on the correct class.",
  },
  {
    title: "Validate, caption, and version",
    detail:
      "Trace every class back to a use case or SRS entity. Keep the names identical to the glossary, ERD, sequence diagrams, and code. Add a figure number and update it when requirements change.",
  },
];

const checklist = [
  "The scope matches what the instructor asked for: per use case or system-wide.",
  "Every class traces to at least one use case or SRS entity.",
  "Class names are singular, PascalCase, and match the glossary and ERD.",
  "Attributes have types and visibility; operations describe real behavior.",
  "Every association has a multiplicity at both ends.",
  "Composition and aggregation diamonds sit on the whole end.",
  "Generalization is a true is-a relationship, not a vague similarity.",
  "There are no orphan classes and no classes that exist only to hold a query.",
  "Names match the use case, sequence, ERD, and code.",
  "The figure has a number, caption, version, and legend.",
];

const mistakes = [
  "Turning the ERD into a class diagram by copying foreign-key columns.",
  "Listing getters and setters but no behavior the class actually owns.",
  "Drawing every screen or controller as a domain class without being asked.",
  "Using composition for every relationship.",
  "Leaving multiplicities off one or both ends of an association.",
  "Mixing per-use-case scope and system-wide scope in one diagram.",
  "Inventing attributes that nobody collects or uses.",
  "Never updating the diagram after a use case changes.",
];

const references = [
  {
    label: "GeeksforGeeks: UML Class Diagrams",
    href: "https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/",
    note: "The notation summary on this page is adapted from this reference: class compartments, relationships, multiplicities, and inheritance.",
  },
  {
    label: "UML Diagrams: Class Diagrams Overview",
    href: "https://www.uml-diagrams.org/class-diagrams-overview.html",
    note: "A stricter notation reference for association ends, aggregation, composition, and generalization.",
  },
  {
    label: "Visual Paradigm: What is a Class Diagram?",
    href: "https://www.visual-paradigm.com/guide/uml-unified-modeling-language/what-is-class-diagram/",
    note: "A beginner walkthrough with drawing steps you can compare against your own diagram.",
  },
];

export default function ClassDiagramPage() {
  return (
    <div>
      <section className="border-border-strong bg-spine text-spine-foreground border-b-2">
        <div className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <h1 className="max-w-3xl font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Turn the use case nouns
            <br />
            <span className="text-spine-accent">into a class diagram.</span>
          </h1>
          <p className="text-spine-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
            Shows the building blocks of your system: the classes, what data they hold,
            what actions they do, and how they connect. Draw it after your use case
            diagram is approved, and before sequence diagrams.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
              <Link href="/diagrams#use-case-diagram">
                <ArrowLeft aria-hidden="true" className="size-4" />
                01 · Use case diagram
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
        id="scope"
        className="mx-auto w-full max-w-none scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Confirm the scope with your instructor first
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Ask: &ldquo;Do you want one class diagram for the whole system, or one per use
            case?&rdquo; If silent, draw one system-wide domain model (Option B) and state
            that scope in the SDD.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {scopeOptions.map((option, idx) => (
            <article
              key={option.badge}
              className={
                "border-border bg-card flex flex-col justify-between border border-t-4 p-5 " +
                (idx === 1 ? "border-t-coral" : "border-t-primary")
              }
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-extrabold">
                    {option.title}
                  </h3>
                  <Badge variant="outline" className="shrink-0">
                    {option.badge}
                  </Badge>
                </div>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {option.detail}
                </p>
              </div>
              <p className="border-border text-muted-foreground mt-3 border-t border-dashed pt-2.5 text-xs leading-relaxed">
                <strong className="text-foreground">Example:</strong> {option.example}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="sample-diagram"
        className="border-border bg-card/40 scroll-mt-24 border-y"
      >
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Whole-system class diagram example
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Option B example showing counts (1 or many), whole-part links,
                parent-child classes, and external services. Keep it about your system
                concepts—do not paste raw SQL foreign keys from your ERD.
              </p>
            </div>
            <a
              href="/diagrams/class-diagram-sample.svg"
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
                src="/diagrams/class-diagram-sample.svg"
                alt="Sample UML class diagram showing User, Student, Administrator, Order, OrderItem, MenuItem, Payment, and PaymentGateway with attributes, operations, associations, multiplicities, composition, generalization, and dependency."
                width={1120}
                height={840}
                unoptimized
                className="h-auto w-full rounded-xl"
              />
            </div>
            <figcaption className="border-border text-muted-foreground border-t px-4 py-3 text-xs leading-relaxed">
              <strong className="text-foreground font-medium">Figure 1.</strong> Example
              only—get your own classes from your approved use cases and SRS terms.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            The symbols the panel will check
          </h2>
          <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            Check every line for multiplicities at both ends, diamonds on the whole end,
            and true <em>is-a</em> generalizations.
          </p>
        </div>

        <div className="border-border mt-5 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[54rem] border-collapse text-sm">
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

        {/* Use-Case to Class Mapping + Progressive Disclosure for 8 Steps */}
        <div id="how-to-make-one" className="mt-10 scroll-mt-24">
          <h2 className="font-serif text-2xl font-semibold">
            Deriving classes from use cases
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Nouns with independent identity become classes; actions become operations;
            collected facts become attributes.
          </p>

          <div className="border-border mt-4 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[46rem] border-collapse text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {["Use case", "Candidate classes", "What to look for"].map(
                    (heading) => (
                      <th
                        key={heading}
                        className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {useCaseMap.map((row) => (
                  <tr key={row.useCase} className="border-border border-t align-top">
                    <td className="px-4 py-3 font-medium">{row.useCase}</td>
                    <td className="text-muted-foreground px-4 py-3 font-mono text-xs leading-relaxed">
                      {row.classes}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                      {row.lookFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <details className="border-border bg-card group mt-4 rounded-2xl border p-5">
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

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto grid w-full max-w-none grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8">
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
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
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
              Where the class diagram sits in the SDD and how panels evaluate it.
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
              SDD specimen · 117p PDF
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
              How the domain class model connects to layers, APIs, and deployment.
            </p>
          </Link>
        </div>

        <details className="border-border bg-card group mt-5 rounded-2xl border p-4">
          <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium">
            <span className="inline-flex items-center gap-2">
              <BookOpen aria-hidden="true" className="text-primary size-3.5" />
              UML class diagram references &amp; further reading ({references.length})
            </span>
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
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
      </section>
    </div>
  );
}
