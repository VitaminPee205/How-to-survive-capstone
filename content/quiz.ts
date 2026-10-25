import type { QuizQuestion } from "@/lib/types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "What is the strongest first move when your capstone topic is still just an idea?",
    options: [
      "Choose the newest framework and start coding.",
      "Write a problem statement and talk to three potential users.",
      "Draft the defense deck so you know the ending.",
      "Wait for your adviser to assign a topic.",
    ],
    answer: 1,
    explanation:
      "Capstone is graded on solving a real problem, not on how early you start typing. Validate the problem first so the rest of your decisions have something to point back to.",
    guideSlug: "choosing-a-problem-worth-solving",
    pillar: "process",
  },
  {
    id: "q2",
    question: "Your team keeps adding small features. What should you do?",
    options: [
      "Accept them if they take less than a day.",
      "Split the team so one person builds extras.",
      "Revisit the must / should / could / won't list and defer anything below the cut line.",
      "Remove testing to make room.",
    ],
    answer: 2,
    explanation:
      "Scope creep rarely arrives as one big request. The cut line only works if you enforce it explicitly and record what you deferred.",
    guideSlug: "scoping-to-an-mvp",
    pillar: "process",
  },
  {
    id: "q3",
    question: "Which sentence belongs in the scope and limitations section?",
    options: [
      "The system will be built with React and Supabase.",
      "The system covers enrollment for BSIT students only; payment processing is out of scope.",
      "The system will be amazing and user-friendly.",
      "We will finish all features by the deadline.",
    ],
    answer: 1,
    explanation:
      "Scope and limitations describe boundaries and constraints, not tools or promises. Naming what you will not do protects you during the defense.",
    guideSlug: "writing-a-proposal-that-gets-approved",
    pillar: "process",
  },
  {
    id: "q4",
    question: "How should you choose your stack?",
    options: [
      "The one with the most GitHub stars.",
      "What the team can build, test, and deploy within the capstone timeline.",
      "The one your friend used in a different project.",
      "The hardest one so the panel is impressed.",
    ],
    answer: 1,
    explanation:
      "The best capstone stack is the one your team can finish and explain. Novelty is a liability when you are also writing documentation and preparing a defense.",
    guideSlug: "choosing-your-stack",
    pillar: "technical",
  },
  {
    id: "q5",
    question: "A teammate has missed two weeks of work. What is the best first move?",
    options: [
      "Silently rewrite their part.",
      "Remove their name from the documentation.",
      "Ask for a documented check-in, restate expectations, and agree on a recovery plan.",
      "Complain in the group chat.",
    ],
    answer: 2,
    explanation:
      "You need evidence and a paper trail before escalation. A direct, documented conversation is fair to everyone and protects the team's grade.",
    guideSlug: "handling-free-riders",
    pillar: "team",
  },
  {
    id: "q6",
    question: "Which GitHub workflow is safest for a small capstone team?",
    options: [
      "Everyone commits directly to main to save time.",
      "Feature branches, pull requests, and at least one review before merging.",
      "One person owns all commits.",
      "Email zip files at the end of each week.",
    ],
    answer: 1,
    explanation:
      "Branches and reviews prevent one bad commit from breaking the demo and create a record of who contributed what.",
    guideSlug: "git-and-github-for-teams",
    pillar: "technical",
  },
  {
    id: "q7",
    question: "What is the strongest demo backup?",
    options: [
      "A slide that says the demo will work on defense day.",
      "Screenshots only.",
      "A recorded walkthrough plus seeded demo data and a local fallback.",
      "Hoping the internet works.",
    ],
    answer: 2,
    explanation:
      "A backup demo should be playable without the network and should use data you control. Test it on the actual defense equipment if possible.",
    guideSlug: "deployment-and-demo-environments",
    pillar: "technical",
  },
  {
    id: "q8",
    question: "What makes documentation defensible?",
    options: [
      "Length and decorative screenshots.",
      "A clear chain from objectives to design, implementation, tests, and results.",
      "Copying the format of a previous thesis.",
      "Writing everything in the last week.",
    ],
    answer: 1,
    explanation:
      "The panel is checking whether your claims are traceable. Every objective should point to a design decision and to evidence that it works.",
    guideSlug: "documentation-map",
    pillar: "docs",
  },
  {
    id: "q9",
    question: "The panel asks something you genuinely do not know. What do you say?",
    options: [
      "Make up a confident answer.",
      '"We did not test that. Here is what we know, and here is how we would verify it."',
      "Blame a teammate.",
      "Ask them to answer it.",
    ],
    answer: 1,
    explanation:
      "Panels can forgive a gap. They rarely forgive bluffing. Name the limit, show your reasoning, and describe the next step.",
    guideSlug: "panel-qa-bank",
    pillar: "docs",
  },
  {
    id: "q10",
    question: "When should defense preparation start?",
    options: [
      "The night before.",
      "After the documentation is submitted.",
      "During the build, with a rehearsal and deck skeleton before the final week.",
      "Only if the adviser asks.",
    ],
    answer: 2,
    explanation:
      "The demo and the story should be practiced while there is still time to fix what breaks. Waiting until submission week turns every bug into a crisis.",
    guideSlug: "demo-script-and-defense-deck",
    pillar: "docs",
  },
];
