import { ArrowRight } from "lucide-react";

import { phaseMeta } from "@/content/phases";
import type { Guide, Heading } from "@/lib/types";
import { cn } from "@/lib/utils";

const phaseStyles: Record<Guide["phase"], string> = {
  plan: "border-phase-plan/30 bg-phase-plan/8 hover:bg-phase-plan/15",
  build: "border-phase-build/30 bg-phase-build/8 hover:bg-phase-build/15",
  document: "border-phase-document/35 bg-phase-document/10 hover:bg-phase-document/18",
  defend: "border-phase-defend/30 bg-phase-defend/8 hover:bg-phase-defend/15",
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
      className="border-border bg-background mt-6 rounded-lg border px-4 py-3"
      aria-labelledby="guide-flow-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="guide-flow-heading"
          className="text-muted-foreground font-mono text-[11px] font-bold tracking-[0.06em] uppercase"
        >
          Routing sequence · {steps.length} steps ({phaseMeta[phase].name})
        </h2>
      </div>

      <div
        className="mt-2.5 overflow-x-auto pb-1"
        tabIndex={0}
        role="region"
        aria-label="Guide flow. Scroll horizontally to see every step."
      >
        <ol className="flex min-w-max items-center gap-1.5">
          {steps.map((step, index) => (
            <li key={step.id} className="flex items-center gap-1.5">
              <a
                href={`#${step.id}`}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs transition-colors",
                  styles,
                )}
              >
                <span className="text-muted-foreground font-mono text-[10px] font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-foreground font-semibold">{step.text}</span>
              </a>
              {index < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="text-muted-foreground size-3.5 shrink-0"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
