import type { RolePlaybook } from "@/lib/types";

export const rolePlaybooks: RolePlaybook[] = [
  {
    slug: "project-manager",
    name: "Project Manager",
    short: "Scope, schedule, risk, and communication",
    mission:
      "Keep the project finishable and defensible: one scope, one plan, one risk register, and one paper trail.",
    discovery: {
      focus: "Find the client, run the interview, and protect the scope.",
      tasks: [
        "Lead client hunting: shortlist three real clients and confirm one can meet at least twice.",
        "Write the interview script, take the notes, and send a one-page summary back within 24 hours.",
        "Ask about budget, deadline, and who signs off before the feature list grows.",
        "Re-book any interview with missing answers instead of filling the gaps with guesses.",
        "Turn the answers into a must/should/could/won't scope with written client sign-off.",
      ],
      followUp: "Who approves the budget and the final scope?",
    },
    owns: [
      "Scope, priorities, and change control",
      "Work breakdown, milestones, and schedule",
      "Risk register and escalation",
      "Stakeholder and adviser communication",
      "Document baselines and sign-offs",
      "Defense logistics and the revision plan",
    ],
    standards: [
      {
        docSlug: "srs",
        responsibility:
          "Owns scope, the stakeholder list, acceptance criteria, and sign-off.",
      },
      {
        docSlug: "sdd",
        responsibility:
          "Confirms the design stays within scope and schedule; chairs the design review.",
      },
      {
        docSlug: "std",
        responsibility: "Tracks coverage and quality gates; approves the exit decision.",
      },
      {
        docSlug: "spmp",
        responsibility: "Owns the WBS, schedule, resources, risks, and change control.",
      },
      {
        docSlug: "traceability",
        responsibility:
          "Keeps the baseline approved and uses traceability gaps to drive reviews.",
      },
    ],
    phaseFocus: [
      {
        phase: "plan",
        focus:
          "Turn the proposal into a baseline: scope, WBS, roles, risks, and review dates.",
        deliverable: "Approved SPMP baseline and SRS draft",
      },
      {
        phase: "build",
        focus:
          "Run the weekly rhythm, protect the cut line, and keep decisions written down.",
        deliverable: "Weekly status, risk updates, and change log",
      },
      {
        phase: "document",
        focus: "Run review gates and keep versions, approvals, and evidence consistent.",
        deliverable: "Signed review records and document control log",
      },
      {
        phase: "defend",
        focus: "Own logistics, the demo fallback, and the revision plan.",
        deliverable: "Defense run sheet and revision tracker",
      },
    ],
    weeklyRhythm: [
      "Monday: confirm the week's three priorities and owners.",
      "Wednesday: check integration, risks, and scope changes.",
      "Friday: send the adviser update and update the risk register.",
      "Before each gate: confirm entry criteria and book the review.",
    ],
    handoffs: [
      {
        from: "Adviser and stakeholders",
        to: "Team",
        artifact: "Approved scope, decisions, and priorities",
      },
      {
        from: "Team",
        to: "Adviser",
        artifact: "Weekly status, risks, and decisions needed",
      },
      {
        from: "Project manager",
        to: "Defense panel",
        artifact: "Revision tracker and final document set",
      },
    ],
    redFlags: [
      "Scope changes with no written log",
      "A schedule with no buffer for documentation or rehearsal",
      "Documents with no named owner",
      "Risks that first appear during the defense",
    ],
  },
  {
    slug: "developer",
    name: "Developer",
    short: "Design, build, test, and explain",
    mission:
      "Turn requirements into a working, testable system — and leave a design trail that someone else can explain.",
    discovery: {
      focus: "Test feasibility before the team commits to a platform.",
      tasks: [
        "Ask which devices and platforms the real users have, not which ones sound modern.",
        "Check what a platform requirement does to the stack: iOS-only may mean native Swift or a cross-platform framework decision.",
        "Estimate each must-have against the team's skills, available hours, and the client's budget.",
        "Ask where the current data lives and whether the team can actually access it.",
        "Write down technical assumptions and verify them in the follow-up interview.",
      ],
      followUp: "Which device will most of your users use on day one?",
    },
    owns: [
      "Technical feasibility and estimates",
      "Architecture, components, and interfaces",
      "Implementation and code review",
      "Unit and integration tests",
      "Defect fixes and technical documentation",
      "Requirement-to-design traceability",
    ],
    standards: [
      {
        docSlug: "srs",
        responsibility:
          "Checks feasibility, interfaces, constraints, and technical assumptions.",
      },
      {
        docSlug: "sdd",
        responsibility:
          "Owns architecture, components, interfaces, data design, and design decisions.",
      },
      {
        docSlug: "std",
        responsibility:
          "Writes unit and integration tests, supports test environments, and fixes defects.",
      },
      {
        docSlug: "spmp",
        responsibility:
          "Provides estimates, dependencies, technical risks, and honest progress.",
      },
      {
        docSlug: "traceability",
        responsibility:
          "Links every design element and critical implementation to a requirement ID.",
      },
    ],
    phaseFocus: [
      {
        phase: "plan",
        focus: "Test feasibility and turn requirements into a design the team can build.",
        deliverable: "Architecture sketch, estimates, and SDD draft",
      },
      {
        phase: "build",
        focus:
          "Build the core flows, keep main deployable, and test the risky parts first.",
        deliverable: "Working MVP, reviewed pull requests, and test evidence",
      },
      {
        phase: "document",
        focus: "Explain the design, data model, interfaces, and trade-offs in the SDD.",
        deliverable: "Final SDD, technical appendix, and traceability links",
      },
      {
        phase: "defend",
        focus:
          "Explain the system, demo the core flow, and answer technical questions honestly.",
        deliverable: "Technical demo script and Q&A evidence",
      },
    ],
    weeklyRhythm: [
      "Daily: keep main deployable and review pull requests.",
      "Twice a week: update the SDD and traceability when a design decision changes.",
      "Weekly: demo the current build to a teammate or adviser.",
      "Before a gate: provide test evidence and known limitations.",
    ],
    handoffs: [
      {
        from: "Project manager and QA",
        to: "Developer",
        artifact: "Prioritized requirements and acceptance criteria",
      },
      {
        from: "Developer",
        to: "QA",
        artifact: "Testable build, seed data, interfaces, and known limitations",
      },
      {
        from: "Developer",
        to: "Panel",
        artifact: "Architecture diagram, SDD, and a working demo",
      },
    ],
    redFlags: [
      "A design that exists only in someone's head",
      "Critical paths with no unit or integration tests",
      "Secrets or real user data in the repository",
      "A demo path that has never been rehearsed end to end",
    ],
  },
  {
    slug: "qa",
    name: "QA Engineer",
    short: "Make quality visible and traceable",
    mission:
      "Turn quality into evidence: requirements are testable, tests are repeatable, and results are traceable.",
    discovery: {
      focus: "Make the client's answers testable before build starts.",
      tasks: [
        "Turn every answer into an acceptance criterion the client can confirm.",
        "Ask who the users are and which devices they use; test coverage follows the answer.",
        "Capture non-functional expectations: speed, offline use, privacy, and accessibility.",
        "List the edge cases the client forgot: failed payment, duplicate order, lost connection.",
        'Agree on what "done" means with the client before the first feature is built.',
      ],
      followUp: "What would make you reject the system as unusable?",
    },
    owns: [
      "Test strategy and plan",
      "Test cases and acceptance coverage",
      "Test environment and data",
      "Execution, evidence, and defect log",
      "Coverage and traceability reporting",
      "Exit criteria and test summary",
    ],
    standards: [
      {
        docSlug: "srs",
        responsibility:
          "Checks that every requirement is measurable, testable, and has acceptance criteria.",
      },
      {
        docSlug: "sdd",
        responsibility:
          "Reviews testability, failure modes, interface coverage, and design-to-test mapping.",
      },
      {
        docSlug: "std",
        responsibility:
          "Owns the strategy, cases, execution, evidence, defect log, and summary report.",
      },
      {
        docSlug: "spmp",
        responsibility: "Owns the quality plan, metrics, and entry and exit criteria.",
      },
      {
        docSlug: "traceability",
        responsibility:
          "Links requirements to test cases and results; reports coverage gaps.",
      },
    ],
    phaseFocus: [
      {
        phase: "plan",
        focus: "Review requirements for testability and define the quality strategy.",
        deliverable: "Test strategy and draft STD",
      },
      {
        phase: "build",
        focus: "Build cases, test critical paths, and keep defect evidence current.",
        deliverable: "Executed cases and defect log",
      },
      {
        phase: "document",
        focus: "Turn results into coverage, traceability, and a test summary.",
        deliverable: "STD with evidence and coverage report",
      },
      {
        phase: "defend",
        focus: "Present the evidence and answer questions about gaps and residual risk.",
        deliverable: "Test summary and mock-defense notes",
      },
    ],
    weeklyRhythm: [
      "Early: review requirements for testability before build starts.",
      "After each merge: run the smoke test and update the defect log.",
      "Weekly: update coverage and traceability; flag untested requirements.",
      "Before exit: produce the test summary and confirm exit criteria.",
    ],
    handoffs: [
      {
        from: "Project manager and developer",
        to: "QA",
        artifact: "Approved requirements, design, and a testable build",
      },
      {
        from: "QA",
        to: "Developer",
        artifact: "Reproducible defects with evidence and severity",
      },
      {
        from: "QA",
        to: "Project manager and panel",
        artifact: "Coverage report, test summary, and residual risk",
      },
    ],
    redFlags: [
      "Testing only in the final week",
      "Test cases with no expected result",
      "Pass or fail claims with no evidence",
      "Non-functional requirements that were never tested",
    ],
  },
];

export const roleBySlug = Object.fromEntries(
  rolePlaybooks.map((role) => [role.slug, role]),
) as Record<RolePlaybook["slug"], RolePlaybook>;
