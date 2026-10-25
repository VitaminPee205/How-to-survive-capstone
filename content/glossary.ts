import type { GlossaryTerm } from "@/lib/types";

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Adviser",
    definition:
      "The faculty member who guides your capstone. They review direction and drafts, but they are not your project manager.",
  },
  {
    term: "Authentication",
    definition:
      "Proving who a user is. Authorization is what they are allowed to do after they are identified.",
  },
  {
    term: "Capstone",
    definition:
      "A culminating project that asks you to apply what you learned to a real problem, usually with a working system and a defense.",
  },
  {
    term: "CRUD",
    definition:
      "Create, read, update, delete: the four basic operations most data-driven systems need.",
  },
  {
    term: "Cut line",
    definition:
      "The explicit boundary between features you will finish and features you will defer if time runs short.",
  },
  {
    term: "Defense",
    definition:
      "The presentation and Q&A where your team explains the problem, the system, and the evidence to a panel.",
  },
  {
    term: "Deployment",
    definition:
      "Publishing your system to an environment where someone other than you can use it. Staging is for testing; production is for the real demo.",
  },
  {
    term: "ERD",
    definition:
      "Entity-relationship diagram: a map of your database tables and how they connect.",
  },
  {
    term: "Feasibility",
    definition:
      "Whether the project can realistically be built with your team, tools, budget, and timeline.",
  },
  {
    term: "Limitations",
    definition:
      "The boundaries of what your project covers, including constraints you could not remove. Not the same as excuses.",
  },
  {
    term: "Methodology",
    definition:
      "The approach you used to build and evaluate the system. It should explain the decisions a reader could not guess from the code alone.",
  },
  {
    term: "MVP",
    definition:
      "Minimum viable product: the smallest version that proves the core value and can be demonstrated end to end.",
  },
  {
    term: "Panel",
    definition:
      "The group of faculty or evaluators who review your documentation and ask questions during the defense.",
  },
  {
    term: "Plagiarism",
    definition:
      "Presenting someone else's words, code, or ideas as your own. Cite sources and check your school's policy.",
  },
  {
    term: "Proposal",
    definition:
      "The document that defines the problem, objectives, scope, limitations, and planned approach before you build.",
  },
  {
    term: "Pull request",
    definition:
      "A request to merge a branch into the main codebase. It is where review, discussion, and quality checks happen.",
  },
  {
    term: "Revision",
    definition:
      "The post-defense round of corrections required by the panel. Track every comment and get written confirmation when it is resolved.",
  },
  {
    term: "Rubric",
    definition:
      "The scoring guide the panel uses. Read it before you write the proposal, not after the defense.",
  },
  {
    term: "Scope",
    definition:
      "What the project will and will not cover. A scope without a won't list is not a scope; it is a wish.",
  },
  {
    term: "Scope creep",
    definition:
      "The slow addition of features that were never planned. It is the most common reason capstone teams run out of time.",
  },
  {
    term: "Seed data",
    definition:
      "Realistic sample records loaded into a database so the system can be tested and demonstrated without manual setup.",
  },
  {
    term: "Sprint",
    definition:
      "A short, fixed work period with a small set of goals. A one-week sprint is usually enough for a capstone team.",
  },
  {
    term: "Staging",
    definition:
      "A deployment environment that mirrors production closely enough to catch problems before the real demo.",
  },
  {
    term: "Standup",
    definition:
      "A short recurring check-in covering what you finished, what is next, and what is blocking you.",
  },
  {
    term: "Stakeholder",
    definition:
      "Anyone affected by the problem or the system: users, staff, administrators, or the people who will maintain it.",
  },
  {
    term: "Technical appendix",
    definition:
      "Supporting documentation such as schemas, API references, setup instructions, and test evidence.",
  },
  {
    term: "Turnover",
    definition:
      "Handing the finished system to the people who will use or maintain it, including credentials, setup steps, and known limitations.",
  },
  {
    term: "User manual",
    definition:
      "A task-oriented guide that shows a real user how to complete the core flows without reading your source code.",
  },
];

export const glossaryLetters = Array.from(
  new Set(glossaryTerms.map((entry) => entry.term[0].toUpperCase())),
).sort();
