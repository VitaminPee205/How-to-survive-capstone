"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quizQuestions } from "@/content/quiz";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { cn } from "@/lib/utils";

interface QuizGuide {
  slug: string;
  title: string;
}

function getBand(score: number) {
  if (score <= 3) {
    return {
      title: "Start with the foundations",
      description:
        "You are early, and that is fine. Work through the process pillar first, then come back to this quiz after you have a problem statement and a scope.",
    };
  }
  if (score <= 7) {
    return {
      title: "On track, with gaps",
      description:
        "You have the right instincts. The misses below point to habits that usually decide whether a capstone team finishes calmly or collapses in the last month.",
    };
  }
  return {
    title: "Defense-ready habits",
    description:
      "Strong answers. Keep the habits: scope control, written expectations, rehearsed demos, and honest Q&A. Revisit the guide links below before the final week.",
  };
}

const EMPTY_ANSWERS: Record<string, number> = {};

export function QuizApp({ guides }: { guides: QuizGuide[] }) {
  const { value: answers = EMPTY_ANSWERS, setValue: setAnswers } = useLocalStorage<
    Record<string, number>
  >("csg:quiz-answers:v1", EMPTY_ANSWERS);
  const [submitted, setSubmitted] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const guideMap = useMemo(
    () => new Map(guides.map((guide) => [guide.slug, guide])),
    [guides],
  );

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(
    () =>
      quizQuestions.reduce(
        (total, question) => total + (answers[question.id] === question.answer ? 1 : 0),
        0,
      ),
    [answers],
  );

  const wrongGuides = useMemo(() => {
    const slugs = new Set(
      quizQuestions
        .filter((question) => answers[question.id] !== question.answer)
        .map((question) => question.guideSlug),
    );
    return Array.from(slugs)
      .map((slug) => guideMap.get(slug))
      .filter((guide): guide is QuizGuide => Boolean(guide));
  }, [answers, guideMap]);

  const band = getBand(score);
  const allAnswered = answeredCount === quizQuestions.length;

  function submit() {
    if (!allAnswered) return;
    setSubmitted(true);
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ block: "start" });
    }, 30);
  }

  function retake() {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  }

  return (
    <div>
      {submitted && (
        <div
          ref={resultsRef}
          className="border-primary/25 bg-primary/5 mb-8 scroll-mt-24 rounded-3xl border p-6 sm:p-8"
          aria-live="polite"
        >
          <p className="text-primary flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
            <Sparkles aria-hidden="true" className="size-4" />
            Your result
          </p>
          <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-2">
            <span className="font-serif text-6xl leading-none font-semibold">
              {score}
            </span>
            <span className="text-muted-foreground pb-1 text-lg">
              / {quizQuestions.length}
            </span>
            <span className="border-primary/20 bg-background text-primary ml-auto rounded-full border px-3 py-1 text-xs font-medium">
              {band.title}
            </span>
          </div>
          <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed">
            {band.description}
          </p>

          {wrongGuides.length > 0 && (
            <div className="mt-6">
              <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">
                Read these next
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {wrongGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="border-border bg-card hover:border-primary/30 hover:text-primary inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                  >
                    {guide.title}
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={retake}
              className="rounded-full"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Retake quiz
            </Button>
            <Button asChild className="rounded-full">
              <Link href="/roadmap">
                Open the roadmap
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {quizQuestions.map((question, questionIndex) => {
          const selected = answers[question.id];
          const isCorrect = submitted && selected === question.answer;

          return (
            <fieldset
              key={question.id}
              className={cn(
                "bg-card rounded-2xl border p-5 transition-colors sm:p-6",
                submitted
                  ? isCorrect
                    ? "border-phase-build/40"
                    : "border-phase-defend/40"
                  : "border-border",
              )}
            >
              <legend className="sr-only">
                Question {questionIndex + 1}: {question.question}
              </legend>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="border-border bg-muted text-muted-foreground mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]">
                    {String(questionIndex + 1).padStart(2, "0")}
                  </span>
                  <p className="leading-snug font-medium">{question.question}</p>
                </div>
                {submitted &&
                  (isCorrect ? (
                    <CheckCircle2
                      aria-label="Correct"
                      className="text-phase-build size-5 shrink-0"
                    />
                  ) : (
                    <XCircle
                      aria-label="Incorrect"
                      className="text-phase-defend size-5 shrink-0"
                    />
                  ))}
              </div>

              <div className="mt-4 space-y-2 pl-0 sm:pl-9">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isAnswer = question.answer === optionIndex;

                  return (
                    <label
                      key={option}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors",
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/50",
                        submitted && isAnswer && "border-phase-build/50 bg-phase-build/5",
                        submitted &&
                          isSelected &&
                          !isAnswer &&
                          "border-phase-defend/50 bg-phase-defend/5",
                        submitted && "cursor-default",
                      )}
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={optionIndex}
                        checked={isSelected}
                        disabled={submitted}
                        onChange={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            [question.id]: optionIndex,
                          }))
                        }
                        className="accent-primary mt-0.5 size-4 shrink-0"
                      />
                      <span className="leading-relaxed">{option}</span>
                    </label>
                  );
                })}
              </div>

              {submitted && (
                <div className="bg-muted/50 text-muted-foreground mt-4 rounded-xl p-3 text-sm leading-relaxed sm:ml-9">
                  <p>{question.explanation}</p>
                  <Link
                    href={`/guides/${question.guideSlug}`}
                    className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                  >
                    Read the related guide
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </Link>
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {!submitted && (
        <div className="border-border bg-card/95 sticky bottom-4 mt-6 rounded-2xl border p-4 shadow-lg backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <Progress
                value={(answeredCount / quizQuestions.length) * 100}
                label="Quiz completion"
                className="h-1.5 w-28"
              />
              <span className="text-muted-foreground text-xs">
                {answeredCount} of {quizQuestions.length} answered
              </span>
            </div>
            <Button
              type="button"
              onClick={submit}
              disabled={!allAnswered}
              className="rounded-full"
            >
              See my score
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
