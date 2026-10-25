import type { FaqItem } from "@/lib/types";

export const faqItems: FaqItem[] = [
  {
    question: "Is capstone the same as a thesis?",
    answer:
      "Not exactly. A thesis is usually research-first; a capstone is usually build-first. You still need a problem, evidence, and documentation, but the main deliverable is a working system. Check your handbook for the exact definition and grading weights at your school.",
  },
  {
    question: "Why does the site ask for my school?",
    answer:
      "It uses your school and place to show the right edition: SCC students get the SCC IT edition, while other schools get the general capstone track. The choice stays in your browser, nothing is sent anywhere, and you can change it from the header or the mobile menu at any time.",
  },
  {
    question: "How many members should a capstone team have?",
    answer:
      "Whatever your handbook allows. Do not treat a bigger team as automatically better: more people means more coordination and more chances for uneven contribution. Pick a size where every person has a clear owner role.",
  },
  {
    question: "Can we change our topic after the proposal is approved?",
    answer:
      "Sometimes, but it costs time and usually needs written approval. Ask your adviser before you rebuild anything. If the change is small, document it as a scope revision; if it is large, you may need to resubmit.",
  },
  {
    question: "How much code is expected?",
    answer:
      "Enough to demonstrate the core problem is solved, not enough to look like a startup. A small, working, well-documented system beats a large, broken one. Focus on the flows your panel will actually test.",
  },
  {
    question: "Do we need a mobile app?",
    answer:
      "Only if the problem requires one. A responsive web app is usually easier to build, test, demo, and document. Choose the platform that reduces risk for your team, then justify the choice in your methodology.",
  },
  {
    question: "What if a teammate stops contributing?",
    answer:
      "Move quickly and document everything: check in privately, restate expectations in writing, agree on a recovery plan, and escalate to your adviser if the pattern continues. Keep task-board history and commit records.",
  },
  {
    question: "What if our demo breaks during the defense?",
    answer:
      "Switch to the recorded backup, explain what the audience is seeing, and keep going. Rehearse the switch so it does not look like panic. A prepared fallback often earns more respect than a flawless demo.",
  },
  {
    question: "Can we use AI tools?",
    answer:
      "Follow your school's policy and your adviser's rules. If AI use is allowed, disclose it, verify everything it produces, and make sure you can explain every line of your system. Never submit generated text you do not understand.",
  },
  {
    question: "How long should the documentation be?",
    answer:
      "As long as the rubric requires, and no longer. Panels care about traceability and clarity more than page count. Ask for the required chapter template and follow it closely.",
  },
  {
    question: "What happens if we fail the defense?",
    answer:
      "Policies vary by school. Ask early what the revision or re-defense process is, what the deadline is, and who approves the resubmission. Knowing the process removes a lot of panic.",
  },
  {
    question: "How do we choose an adviser?",
    answer:
      "Look for someone with relevant domain knowledge, realistic availability, and a communication style that works for your team. Ask former students how responsive they are and what they expect in draft reviews.",
  },
  {
    question: "When should we start?",
    answer:
      "As soon as the term starts. The first two weeks set the scope, the team agreement, and the proposal. Teams that start late usually cut testing and defense practice, which is exactly where grades are lost.",
  },
];
