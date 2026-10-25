import type { DiscoveryExample, DiscoveryStage } from "@/lib/types";

export const discoveryStages: DiscoveryStage[] = [
  {
    id: "hunt",
    title: "Hunt for a client",
    summary:
      "A capstone needs a real client, not a hypothetical user. Find one person or organization that will talk to you, answer follow-ups, and confirm the scope.",
    tasks: [
      "Shortlist three real clients: a local business, a student organization, or an office on campus.",
      "Confirm one can meet at least twice and will answer follow-up questions.",
      "Bring a one-page interview plan, not a pitch deck.",
    ],
    followUp:
      "Who else in your organization feels this problem, and can we talk to them?",
  },
  {
    id: "gather",
    title: "Gather the data",
    summary:
      "Interview for facts: the workflow, the users, the devices, and the constraints. Do not ask whether they like your idea.",
    tasks: [
      "Ask who the users are and what each one needs to do.",
      "Walk through the current process step by step, including the workarounds.",
      "Ask what devices and platforms the users have: web, Android, iOS, or desktop.",
      "Ask where the data lives today, who owns it, and whether you can access it.",
      "Ask about the deadline and who approves the work; set your team's budget before the feature list grows.",
    ],
    followUp: "What did we not ask that we should have?",
  },
  {
    id: "analyze",
    title: "Analyze users and constraints",
    summary:
      "Turn the notes into user types, requirements, and constraints. The answers, not the feature wishlist, decide the scope.",
    tasks: [
      "Group users by what they need to do, not by job title.",
      "Map each user type to a device and a core workflow.",
      "Translate each pain point into a requirement with an acceptance test.",
      "Write every assumption and unanswered question into one list.",
    ],
    followUp: "Which user or device have we not covered yet?",
  },
  {
    id: "follow-up",
    title: "Follow up, or re-interview",
    summary:
      "A missed answer is not a gap to fill with a guess. Send the notes back, ask one follow-up question, and re-schedule if you need to.",
    tasks: [
      "End every interview with a follow-up question and put the next meeting on the calendar.",
      "Send a one-page summary within 24 hours and ask the client to correct it.",
      "If an answer is vague, re-book instead of inventing a requirement.",
      "Record who said what, with dates, for the SRS and the defense.",
    ],
    followUp: "Can we meet again before we start building to confirm the missing pieces?",
  },
  {
    id: "scope",
    title: "Analyze the scope",
    summary:
      "Your team's budget and capacity set the cut line. Scope is a negotiation with the client, not a feature list.",
    tasks: [
      "Sort each feature into must, should, could, and won't.",
      "Estimate each must-have against your team's skills and available hours.",
      "Set the team's budget for tools and hosting; never ask the client to fund the capstone or make payment a condition.",
      "Explain what the deadline and your team's budget buy, and what they do not.",
      "Get written sign-off on the scope and the change rule.",
    ],
    followUp:
      "If the deadline moved or your team's budget shrank, which feature would you drop first?",
  },
];

export const discoveryExample: DiscoveryExample = {
  title: "Worked example: the ordering app",
  scenario:
    "A client asks for an ordering app. Before anyone picks a stack, gather the users, the devices, and the money.",
  decisions: [
    {
      label: "Users",
      detail:
        "Customers order, staff manage the queue, and the owner reads sales. That is three sets of screens and permissions, not one.",
    },
    {
      label: "Devices",
      detail:
        "If customers need iOS, check the framework and build budget early. A native Swift app and a cross-platform build carry different costs; web-only may be the honest MVP.",
    },
    {
      label: "Budget",
      detail:
        "Your team's budget and available hours cap the build. Online payments, for example, cost integration and test time you may not have. If the client is close and offers to help with a cost, treat it as a bonus, not a requirement.",
    },
    {
      label: "Cut line",
      detail:
        "Ship the core order flow first. Move loyalty points and push notifications to the won't list or a later version.",
    },
  ],
};
