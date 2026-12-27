import type { Metadata } from "next";

import { QuizApp } from "@/components/quiz-app";
import { Badge } from "@/components/ui/badge";
import { quizQuestions } from "@/content/quiz";
import { getAllGuides } from "@/lib/content";

export const metadata: Metadata = {
  title: "Capstone Readiness Quiz",
  description:
    "Ten questions on scope, teamwork, git, documentation, and defense. Get a score and a short reading list for your gaps.",
};

export default function QuizPage() {
  const guides = getAllGuides().map((guide) => ({
    slug: guide.slug,
    title: guide.title,
  }));

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-border-strong border-b-2 pb-6">
        <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
          How ready are you, really?
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Ten questions on the habits that decide most capstone outcomes. Answer honestly;
          the score is for you, not for a grade.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <Badge variant="coral">{quizQuestions.length} QUESTIONS</Badge>
          <span className="text-muted-foreground font-mono text-xs">
            No account · answers stay in this browser tab
          </span>
        </div>
      </div>

      <div className="mt-8">
        <QuizApp guides={guides} />
      </div>
    </div>
  );
}
