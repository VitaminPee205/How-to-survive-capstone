import { ArrowRight } from "lucide-react";

import { phaseMeta } from "@/content/phases";
import type { Guide, Heading } from "@/lib/types";
import { cn } from "@/lib/utils";

const phaseStyles: Record<Guide["phase"], string> = {
  plan: "border-phase-plan/25 bg-phase-plan/5 hover:bg-phase-plan/10",
  build: "border-phase-build/25 bg-phase-build/5 hover:bg-phase-build/10",
  document: "border-phase-document/25 bg-phase-document/5 hover:bg-phase-document/10",
  defend: "border-phase-defend/25 bg-phase-defend/5 hover:bg-phase-defend/10",
};

export function GuideFlow({
  headings,
  phase,
}: {
  headings: Heading[];
  phase: Guide["phase"];
}) {
  const steps = headings.filter(
    (heading) => heading.level === 2 && heading.text.toLowerCase() !== "next step",
  );

  if (steps.length < 2) return null;

  const styles = phaseStyles[phase];

  return (
    <section
      className="border-border bg-card mt-8 rounded-2xl border p-4 shadow-sm sm:p-5"
      aria-labelledby="guide-flow-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
            Guide flow
          </p>
          <h2 id="guide-flow-heading" className="mt-1 font-serif text-lg font-semibold">
            The path through this guide
          </h2>
        </div>
        <span className="text-muted-foreground text-[11px]">
          {steps.length} steps · {phaseMeta[phase].name} · Scroll →
        </span>
      </div>

      <div
        className="mt-4 overflow-x-auto pb-1"
        tabIndex={0}
        role="region"
        aria-label="Guide flow. Scroll horizontally to see every step."
      >
        <ol className="flex min-w-max items-stretch">
          {steps.map((step, index) => (
            <li key={step.id} className="flex items-stretch">
              <a
                href={`#${step.id}`}
                className={cn(
                  "group flex min-h-28 w-44 flex-col rounded-xl border p-3 transition-colors",
                  styles,
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="border-border bg-background text-foreground flex size-6 items-center justify-center rounded-full border font-mono text-[10px] font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                    Step {index + 1}
                  </span>
                </span>
                <span className="text-foreground mt-3 block text-sm leading-snug font-medium">
                  {step.text}
                </span>
              </a>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="flex w-8 shrink-0 items-center justify-center"
                >
                  <ArrowRight className="text-muted-foreground size-4" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
