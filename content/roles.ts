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
        "Before the feature list grows, settle the deadline, who signs off, and the team's own budget.",
        "Never ask the client to fund the capstone or make payment a condition; if the client is close and offers help, treat it as a bonus.",
        "Re-book any interview with missing answers instead of filling the gaps with guesses.",
        "Turn the answers into a must/should/could/won't scope with written client sign-off.",
      ],
      followUp: "Who signs off on the final scope, and what can our team afford to run?",
    },
    owns: [
      "Scope, priorities, and change control",
      "Team budget for tools, hosting, and APIs",
      "Work breakdown, milestones, and schedule",
      "Risk register and escalation",
      "Stakeholder and adviser communication",
      "Attendance log, meeting records, and role reassignment",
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
          "Turn the proposal into a baseline: scope, budget, WBS, roles, risks, and review dates.",
        deliverable: "Approved SPMP baseline and SRS draft",
      },
      {
        phase: "build",
        focus:
          "Run the weekly rhythm, protect the cut line, and keep decisions written down.",
        deliverable: "Weekly status, risk updates, change log, and attendance record",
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
      "Friday: send the adviser update, update the risk register, and confirm the attendance log is current.",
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
        artifact: "Weekly status, risks, attendance, and decisions needed",
      },
      {
        from: "Project manager",
        to: "Defense panel",
        artifact: "Revision tracker and final document set",
      },
    ],
    redFlags: [
      "Scope changes with no written log",
      "A plan that depends on client funding",
      "A schedule with no buffer for documentation or rehearsal",
      "Documents with no named owner",
      "A role with no named owner or backup after a team change",
      "Attendance that exists only in someone's memory",
      "Risks that first appear during the defense",
    ],
  },
  {
    slug: "developer",
    name: "Developer",
    short: "Build it, diagram it, and defend the stack",
    mission:
      "The heaviest role on the team: you implement the system, draw the diagrams that explain it, and choose a stack you can actually deploy. The code, the document trail, and the demo all land on you, so protect your build time and write decisions down as you go.",
    realityCheck: {
      title: "The workload is real",
      body: "You are not just the coder. You own the diagrams, the SDD, the deployment path, and the technical answers at the defense. If the team treats documentation as your side task, it will land on you in the last two weeks. Ask the project manager to put diagram and SDD deadlines in the plan and to protect a build window that does not include writing everyone else's chapters.",
    },
    discovery: {
      focus: "Choose a stack you can deploy, not just one you can run on your laptop.",
      tasks: [
        "Ask which devices and browsers the real users have before you pick a platform.",
        "Host a skeleton and connect the database before the feature list grows; the first deployment is part of the design, not an afterthought.",
        "Check the free-tier limits that will affect the demo: build minutes, bandwidth, database size, cold starts, and whether a card is required.",
        "Estimate each must-have against your own skills and the remaining weeks, not against an ideal team.",
        "Write down the stack decision, the alternatives, and the trade-offs; the panel will ask why.",
        "Ask where the current data lives and whether the team can actually access it.",
        "Agree who draws which diagram: use case, class, sequence, activity, and collaboration.",
      ],
      followUp:
        "Can you open the deployed skeleton on the device you will use at the defense?",
    },
    diagrams: [
      {
        name: "Use case diagram",
        purpose:
          "Defines the system boundary, the actors, and the functional scope the panel will grade.",
      },
      {
        name: "Class diagram",
        purpose:
          "Turns the nouns in the requirements into models, tables, relationships, and constraints.",
      },
      {
        name: "Sequence diagram",
        purpose:
          "Shows the step-by-step message flow for one use case, including frontend, API, service, and database calls.",
      },
      {
        name: "Activity diagram",
        purpose:
          "Shows the workflow, decisions, and alternate paths for a business process.",
      },
      {
        name: "Collaboration diagram",
        purpose:
          "Shows how objects work together to carry out a use case when the relationships matter more than the timeline.",
      },
    ],
    owns: [
      "Use case, class, sequence, activity, and collaboration diagrams",
      "Architecture, components, interfaces, and data model",
      "Tech stack selection, feasibility, and deployment constraints",
      "Implementation and code review",
      "Unit and integration tests",
      "Defect fixes and technical documentation",
      "Requirement-to-design traceability",
    ],
    standards: [
      {
        docSlug: "srs",
        responsibility:
          "Checks feasibility and turns the requirements into the Master Use Case Diagram; flags requirements that cannot be built, deployed, or tested.",
      },
      {
        docSlug: "sdd",
        responsibility:
          "Owns the architecture and the class, sequence, activity, and collaboration diagrams — and keeps every diagram in sync with the code.",
      },
      {
        docSlug: "std",
        responsibility:
          "Writes unit and integration tests, supports test environments, and fixes defects.",
      },
      {
        docSlug: "spmp",
        responsibility:
          "Provides estimates, dependencies, technical risks, and honest progress; the stack choice changes the schedule.",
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
        focus:
          "Choose the stack by deployment first, then draw the use case, class, sequence, activity, and collaboration diagrams before the code hardens.",
        deliverable:
          "Stack decision with trade-offs, deployment spike, and SDD diagram set",
      },
      {
        phase: "build",
        focus:
          "Build the core flows, keep main deployable, and update the diagrams when the code changes.",
        deliverable:
          "Working MVP, deployed build, reviewed pull requests, and test evidence",
      },
      {
        phase: "document",
        focus:
          "Turn the diagrams and code into an SDD the panel can follow; reconcile every diagram with the final implementation.",
        deliverable: "Final SDD, diagram set, technical appendix, and traceability links",
      },
      {
        phase: "defend",
        focus:
          "Explain the diagrams, defend the stack choice, and demo the deployed system honestly.",
        deliverable: "Technical demo script, deployment fallback, and Q&A evidence",
      },
    ],
    weeklyRhythm: [
      "Daily: keep main deployable and review pull requests.",
      "Twice a week: update the diagrams and SDD when a design or stack decision changes.",
      "Weekly: deploy the current build and demo it to a teammate or adviser.",
      "Before a gate: verify the diagrams match the code and provide test evidence.",
    ],
    handoffs: [
      {
        from: "Project manager and QA",
        to: "Developer",
        artifact:
          "Prioritized requirements, acceptance criteria, and protected build time",
      },
      {
        from: "Developer",
        to: "Project manager",
        artifact:
          "Stack decision, deployment constraints, estimates, and technical risks",
      },
      {
        from: "Developer",
        to: "QA",
        artifact:
          "Testable build, deployed environment, seed data, interfaces, and known limitations",
      },
      {
        from: "Developer",
        to: "Panel",
        artifact: "Diagram set, SDD, deployed system, and a working demo",
      },
    ],
    redFlags: [
      "A stack chosen for the resume, not for the deadline or the deployment target",
      "Diagrams drawn after the defense deck, not before the code",
      "A design that exists only in someone's head",
      "Critical paths with no unit or integration tests",
      "A demo that only runs on the developer's laptop",
      "The developer owning every document because no one else will",
      "Secrets or real user data in the repository",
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
