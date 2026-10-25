import type { Metadata } from "next";
import { Sparkles } from "lucide-react";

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
      <div className="max-w-3xl">
        <Badge variant="outline" className="gap-2">
          <Sparkles aria-hidden="true" className="size-3" />
          {quizQuestions.length} questions
        </Badge>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          How ready are you, really?
        </h1>
        <p className="text-muted-foreground mt-3 max-w-2xl text-base leading-relaxed">
          Ten questions on the habits that decide most capstone outcomes. Answer honestly;
          the score is for you, not for a grade.
        </p>
        <p className="text-muted-foreground mt-3 text-xs">
          No account, no email, no server. Your answers stay in this tab.
        </p>
      </div>

      <div className="mt-8">
        <QuizApp guides={guides} />
      </div>
    </div>
  );
}
