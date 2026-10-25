import type { Phase, PhaseMeta } from "@/lib/types";

export const phaseMeta: Record<Phase, PhaseMeta> = {
  plan: {
    id: "plan",
    name: "Plan",
    order: 1,
    tagline: "Pick a problem worth solving.",
    description:
      "Turn a vague idea into an approved, scoped project with a team that knows what it signed up for.",
    youAreHere: [
      "You have a topic idea but no approved proposal yet.",
      "You are still deciding who is on the team and who leads what.",
      "Your scope is a sentence, not a feature list with a cut line.",
    ],
    milestone:
      "Approved proposal + signed team charter + a timeline that ends at the defense date.",
  },
  build: {
    id: "build",
    name: "Build",
    order: 2,
    tagline: "Ship the smallest thing that proves the point.",
    description:
      "Build a working MVP, keep the scope under control, and leave enough time to document and rehearse.",
    youAreHere: [
      "Your proposal is approved and the core features are being built.",
      "You are juggling coding, testing, and adviser check-ins.",
      "The demo is still an idea rather than a rehearsed flow.",
    ],
    milestone:
      "A deployed MVP with seeded demo data, a passing smoke test, and a recorded backup demo.",
  },
  document: {
    id: "document",
    name: "Document",
    order: 3,
    tagline: "Turn the work into evidence.",
    description:
      "Capture decisions, tests, and screenshots while they are fresh so the panel can follow your reasoning.",
    youAreHere: [
      "The system mostly works and the writing has started.",
      "You are collecting screenshots, test results, and meeting notes.",
      "Your chapters exist as scattered drafts instead of one narrative.",
    ],
    milestone:
      "A complete documentation draft with chapters, test evidence, user manual, and citations.",
  },
  defend: {
    id: "defend",
    name: "Defend",
    order: 4,
    tagline: "Tell the story, then survive the questions.",
    description:
      "Rehearse the demo, build a deck tied to the rubric, and prepare honest answers for the panel.",
    youAreHere: [
      "Documentation is submitted or nearly submitted.",
      "You have a defense date and a demo that needs rehearsal.",
      "Your team has practiced the happy path but not the failure cases.",
    ],
    milestone:
      "A timed demo, a rehearsed deck, a Q&A bank, and a revision plan for panel feedback.",
  },
};

export const phases = Object.values(phaseMeta).sort((a, b) => a.order - b.order);
