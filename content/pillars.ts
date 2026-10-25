import type { Pillar, PillarMeta } from "@/lib/types";

export const pillarMeta: Record<Pillar, PillarMeta> = {
  process: {
    id: "process",
    name: "Process",
    description:
      "Deadlines, scope, proposals, and the decisions that set up everything else.",
  },
  technical: {
    id: "technical",
    name: "Technical",
    description:
      "Stack choices, architecture, git, deployment, and shipping something real.",
  },
  team: {
    id: "team",
    name: "Team",
    description: "Roles, agreements, communication, and handling the people problem.",
  },
  docs: {
    id: "docs",
    name: "Docs & Defense",
    description:
      "Documentation, ISO-style standards, demos, defense decks, and the panel Q&A.",
  },
};

export const pillars = Object.values(pillarMeta);
