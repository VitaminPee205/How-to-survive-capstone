import type { StandardsDoc } from "@/lib/types";

export const standardsDocs: StandardsDoc[] = [
  {
    slug: "srs",
    code: "SRS",
    name: "Software Requirements Specification",
    standard: "Common reference: ISO/IEC/IEEE 29148:2018",
    purpose:
      "Defines what the system must do, for whom, under what constraints, and how every requirement will be accepted.",
    owner: "project-manager",
    tags: ["SRS", "requirements", "ISO 29148", "acceptance criteria", "traceability"],
    sections: [
      {
        title: "Change History Log and Document Control",
        description:
          "Records all revisions across Capstone 1 and Capstone 2 (Table 1: Date, Reason, Suggested By, Version).",
      },
      {
        title: "Purpose and scope",
        description:
          "State what the system is, which problem it solves, and which boundaries are outside this version.",
      },
      {
        title: "Definitions, acronyms, and references",
        description:
          "Domain terms (e.g., logistics modes, proprietary credits) and technical acronyms (RBAC, API, SMS, RWD), plus APA 7th ed literature.",
      },
      {
        title: "Product perspective and context",
        description:
          "Show external systems, APIs, cloud database, and user-facing devices (Figure 1: Product Perspective).",
      },
      {
        title: "Product functions (Master Use Case Diagram)",
        description:
          "Defines system boundaries, primary/admin actors, and all use cases using <<include>> and <<extend>> (Figure 2).",
      },
      {
        title: "User characteristics and RBAC",
        description:
          "Name primary users, branch managers, administrators, and their explicit role-based access permissions.",
      },
      {
        title: "Assumptions and constraints",
        description:
          "Record hardware, network, API rate limits, mobile camera requirements, and operational constraints.",
      },
      {
        title: "External interface requirements",
        description:
          "Specify user interfaces, hardware devices, software runtimes, and communication protocols (HTTPS, JSON, SQL).",
      },
      {
        title: "Functional requirements (Use Case Specs)",
        description:
          "Organized 1:1 by Use Case: Brief Description, Pre-Process, Step-by-Step sunny/rainy paths, and Post-Process.",
      },
      {
        title: "Performance and design constraints",
        description:
          "Measurable benchmarks (latency, concurrent capacity, sync speed) and architectural design constraints.",
      },
      {
        title: "Software system attributes (ISO 25010)",
        description:
          "Formal quality characteristics: Functional Suitability, Reliability, Usability, Security, Portability, Efficiency, Maintainability, Compatibility.",
      },
      {
        title: "Appendixes (Pre-Approval and MOA)",
        description:
          "Formal signed documentation: Capstone Committee Pre-Approval Sheet and Client-Developer Memorandum of Agreement.",
      },
    ],
    responsibilities: {
      "project-manager":
        "Owns scope, stakeholders, acceptance criteria, and sign-off. Keeps the document under change control.",
      developer:
        "Contributes feasibility, interfaces, constraints, and technical assumptions. Flags requirements that cannot be built or tested.",
      qa: "Checks that every requirement is measurable, testable, and paired with a verification method and acceptance criterion.",
    },
    reviewGate: {
      name: "Requirements review",
      entry: [
        "Problem statement and stakeholder list",
        "Draft SRS with requirement IDs",
        "Known interfaces, assumptions, and constraints",
        "Open-questions log",
      ],
      exit: [
        "Every requirement has an ID, priority, and acceptance criterion",
        "Non-functional requirements have measurable targets",
        "No unresolved TBDs inside the approved scope",
        "Stakeholders and adviser have reviewed the draft",
        "Traceability IDs are ready for design and tests",
      ],
    },
    panelQuestions: [
      "Show me how a use case in your diagram connects to its Section 3.2 specification and its test case in the STD.",
      "Why is this relationship marked as <<extend>> rather than <<include>> in your Use Case Diagram?",
      "How did your SRS evolve between your Capstone 1 proposal and your Capstone 2 final defense in Table 1?",
      "Which requirements are non-functional, and how did you measure them against ISO 25010 attributes?",
      "What is explicitly out of scope, and where is that written?",
    ],
    template: "/reference/scc/ramstone-srs.pdf",
    relatedGuides: [
      "how-to-write-an-srs-and-use-cases",
      "writing-a-proposal-that-gets-approved",
      "choosing-a-problem-worth-solving",
      "documentation-map",
    ],
  },
  {
    slug: "sdd",
    code: "SDD",
    name: "Software Design Description",
    standard: "Common references: ISO/IEC/IEEE 1016:2017 and ISO/IEC/IEEE 42010:2022",
    purpose:
      "Explains how the system is structured, how its parts communicate, and why the design satisfies the requirements.",
    owner: "developer",
    tags: ["SDD", "design", "architecture", "ISO 1016", "42010", "traceability"],
    sections: [
      {
        title: "Design overview and goals",
        description:
          "Summarize the architecture and the design qualities the solution is optimizing for.",
      },
      {
        title: "Architecture and viewpoints",
        description:
          "Show the system context, component view, deployment view, and the use case, class, sequence, activity, and collaboration diagrams the panel expects.",
      },
      {
        title: "Components and responsibilities",
        description:
          "Describe what each component owns, what it must not own, and how responsibilities are separated.",
      },
      {
        title: "Interfaces and contracts",
        description:
          "Document internal and external interfaces, request and response shapes, errors, and ownership.",
      },
      {
        title: "Data design",
        description:
          "Explain the schema, relationships, keys, constraints, and how data moves through the system.",
      },
      {
        title: "Security, errors, and failure modes",
        description:
          "Describe authentication, authorization, validation, logging, and what happens when dependencies fail.",
      },
      {
        title: "Design decisions and trade-offs",
        description:
          "Record the important decisions, alternatives considered, and the reason for the chosen path.",
      },
      {
        title: "Traceability to requirements",
        description:
          "Map design elements to SRS requirement IDs so reviewers can follow the chain.",
      },
      {
        title: "Deployment and operations view",
        description:
          "Show environments, configuration, secrets, monitoring, and the demo or production topology.",
      },
    ],
    responsibilities: {
      "project-manager":
        "Confirms the design stays within approved scope and schedule. Chairs the design review and records decisions.",
      developer:
        "Owns the architecture, components, interfaces, data design, the use case, class, sequence, activity, and collaboration diagrams, and the rationale behind each important decision.",
      qa: "Reviews testability, failure modes, interface coverage, and whether every design element can be verified.",
    },
    reviewGate: {
      name: "Design review",
      entry: [
        "Approved SRS",
        "Use case, class, sequence, activity, and collaboration diagrams",
        "Component list and interface sketch",
        "Draft SDD with interfaces and data design",
        "Known risks and open design decisions",
      ],
      exit: [
        "Every major requirement maps to a design element",
        "Interfaces, data, and failure paths are documented",
        "Security and error handling are addressed",
        "Design decisions and trade-offs are recorded",
        "QA and adviser have reviewed the design",
        "Design is baselined for build",
      ],
    },
    panelQuestions: [
      "Walk me through one request from the interface to the database and back.",
      "Which design decision would you change if you had another month?",
      "Where are the interfaces defined, and who owns each one?",
      "How does the design satisfy the non-functional requirements?",
      "What happens when an external service fails?",
    ],
    template: "/reference/scc/ramstone-sdd.pdf",
    relatedGuides: [
      "how-to-write-an-srs-and-use-cases",
      "architecture-101-for-capstones",
      "choosing-your-stack",
      "documentation-map",
    ],
  },
  {
    slug: "std",
    code: "STD",
    name: "Software Test Documentation",
    standard:
      "Common reference: ISO/IEC/IEEE 29119-3:2021 (supersedes IEEE 829). Some programs call this a Software Test Description.",
    purpose:
      "Makes quality visible: what was tested, how it was tested, what passed or failed, and which requirements the evidence covers.",
    owner: "qa",
    tags: ["STD", "testing", "ISO 29119", "test cases", "evidence"],
    sections: [
      {
        title: "Test scope and objectives",
        description:
          "State what is in scope, what is not, and the quality risks the test effort is addressing.",
      },
      {
        title: "Test strategy and levels",
        description:
          "Define unit, integration, system, acceptance, regression, and any non-functional testing.",
      },
      {
        title: "Entry and exit criteria",
        description:
          "Make the conditions for starting and finishing each test level explicit and measurable.",
      },
      {
        title: "Environment, tools, and data",
        description:
          "Record the environment, versions, test data, accounts, tools, and known constraints.",
      },
      {
        title: "Test cases",
        description:
          "Give every case an ID, preconditions, steps, expected result, actual result, and status.",
      },
      {
        title: "Execution results",
        description: "Show what was run, when, by whom, and where the evidence lives.",
      },
      {
        title: "Defect log and severity",
        description:
          "Track reproducible defects, severity, owner, status, and the retest result.",
      },
      {
        title: "Coverage and traceability",
        description:
          "Map test cases to requirement IDs and show which requirements are covered, partial, or untested.",
      },
      {
        title: "Test summary and sign-off",
        description:
          "Summarize results, residual risks, known gaps, and who approved the exit decision.",
      },
    ],
    responsibilities: {
      "project-manager":
        "Tracks coverage and quality gates, resolves priority conflicts, and approves exit and release decisions.",
      developer:
        "Writes unit and integration tests, supports test environments and seed data, and fixes defects with evidence.",
      qa: "Owns the strategy, cases, execution, evidence, defect log, and summary report. Confirms exit criteria.",
    },
    reviewGate: {
      name: "Test readiness review",
      entry: [
        "Approved SRS and SDD",
        "Draft test strategy and cases",
        "Test environment and data available",
        "Agreed entry criteria",
      ],
      exit: [
        "Cases are reviewed and traceable to requirements",
        "Environment and test data are ready",
        "Smoke test passes on the test build",
        "Defect severity and triage rules are agreed",
        "Exit criteria are measurable and owned",
      ],
    },
    panelQuestions: [
      "Show me the test case for your riskiest requirement.",
      "What are your entry and exit criteria?",
      "Which tests did you not run, and why?",
      "How do you know your test data is representative?",
      "Where is the evidence for this passing result?",
    ],
    template: "/reference/scc/ramstone-std.pdf",
    relatedGuides: [
      "how-to-write-an-srs-and-use-cases",
      "deployment-and-demo-environments",
      "documentation-map",
      "panel-qa-bank",
    ],
  },
  {
    slug: "spmp",
    code: "SPMP",
    name: "Software Project Management Plan",
    standard: "Common reference: IEEE 1058, aligned with ISO/IEC/IEEE 16326:2019",
    purpose:
      "Defines how the work will be planned, staffed, monitored, controlled, and communicated from approval to defense.",
    owner: "project-manager",
    tags: ["SPMP", "project management", "IEEE 1058", "16326", "risk", "schedule"],
    sections: [
      {
        title: "Project scope and objectives",
        description:
          "Summarize the approved scope, success criteria, assumptions, and constraints.",
      },
      {
        title: "Work breakdown structure",
        description:
          "Break the work into deliverables and tasks with owners and completion criteria.",
      },
      {
        title: "Schedule and milestones",
        description:
          "Show the baselined dates, dependencies, critical path, and buffer for review and defense.",
      },
      {
        title: "Roles and responsibilities",
        description:
          "Assign an owner and backup for every area, including documents and quality.",
      },
      {
        title: "Resources and constraints",
        description:
          "Record people, tools, environments, access, budget, and anything that limits the plan.",
      },
      {
        title: "Risk register",
        description:
          "List risks with likelihood, impact, trigger, mitigation, owner, and review date.",
      },
      {
        title: "Quality plan and review gates",
        description:
          "Define the reviews, entry and exit criteria, and evidence required at each gate.",
      },
      {
        title: "Communication plan",
        description:
          "Set the meeting cadence, status format, channels, and decision log.",
      },
      {
        title: "Configuration management and change control",
        description:
          "Explain how versions, documents, code, and scope changes are controlled and approved.",
      },
      {
        title: "Monitoring and reporting",
        description:
          "Define the metrics, status reports, and escalation path when the plan drifts.",
      },
    ],
    responsibilities: {
      "project-manager":
        "Owns the WBS, schedule, resources, risks, communication, and change control. Maintains the baseline.",
      developer:
        "Provides estimates, dependencies, technical risks, and honest progress against the plan.",
      qa: "Owns the quality plan, metrics, entry and exit criteria, and audit evidence.",
    },
    reviewGate: {
      name: "Plan baseline review",
      entry: [
        "Approved scope and objectives",
        "Draft WBS and estimates",
        "Initial risk register",
        "Proposed review gates and role assignments",
      ],
      exit: [
        "Schedule and milestones are baselined",
        "Owners and backups are assigned",
        "Risks have mitigations and review dates",
        "Change control and reporting are agreed",
        "Adviser has reviewed the plan",
      ],
    },
    panelQuestions: [
      "How did you estimate this schedule?",
      "What is your top risk, and what is the mitigation?",
      "How do you control scope changes?",
      "Who approves a change, and where is the record?",
      "How do you know the project is on track this week?",
    ],
    template: "/reference/scc/ramstone-spmp.pdf",
    relatedGuides: [
      "how-to-write-an-srs-and-use-cases",
      "choosing-an-sdlc-model",
      "team-charter-and-roles",
      "adviser-communication",
      "scoping-to-an-mvp",
    ],
  },
];

export const standardBySlug = Object.fromEntries(
  standardsDocs.map((doc) => [doc.slug, doc]),
) as Record<StandardsDoc["slug"], StandardsDoc>;

export const standardSlugs = new Set(standardsDocs.map((doc) => doc.slug));
