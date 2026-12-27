import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import { PillarIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { phaseMeta } from "@/content/phases";
import { pillarMeta } from "@/content/pillars";
import type { GuideSummary, Phase } from "@/lib/types";
import { cn } from "@/lib/utils";

const phaseTopRule: Record<Phase, string> = {
  plan: "border-t-phase-plan",
  build: "border-t-phase-build",
  document: "border-t-phase-document",
  defend: "border-t-phase-defend",
};

export function GuideCard({
  guide,
  className,
  showPillar = true,
  matchedHeadings = [],
}: {
  guide: GuideSummary;
  className?: string;
  showPillar?: boolean;
  matchedHeadings?: { id: string; text: string }[];
}) {
  const visibleMatches = matchedHeadings.slice(0, 3);
  const hiddenMatchCount = matchedHeadings.length - visibleMatches.length;

  return (
    <div
      className={cn(
        "bindery-tab-slide group border-border bg-card hover:border-foreground flex h-full flex-col border border-t-4 hover:-translate-y-0.5",
        phaseTopRule[guide.phase],
        className,
      )}
    >
      <Link
        href={`/guides/${guide.slug}`}
        className="focus-visible:ring-ring focus-visible:ring-offset-background flex flex-1 flex-col p-5 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <div className="flex items-center justify-between gap-3">
          <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
          <span className="text-muted-foreground inline-flex items-center gap-1 font-mono text-xs">
            <Clock aria-hidden="true" className="size-3" />
            {guide.readingTime} min
          </span>
        </div>

        <h3 className="group-hover:text-primary mt-3.5 font-display text-lg leading-snug font-extrabold tracking-tight transition-colors">
          {guide.title}
        </h3>

        <p className="text-muted-foreground mt-2 line-clamp-2 flex-1 text-sm leading-relaxed">
          {guide.description}
        </p>

        {showPillar ? (
          <div className="border-border text-muted-foreground mt-4 flex items-center justify-between border-t border-dashed pt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <PillarIcon pillar={guide.pillar} className="text-primary size-3.5" />
              {pillarMeta[guide.pillar].name}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="text-primary size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        ) : null}
      </Link>

      {visibleMatches.length > 0 && (
        <div className="border-border border-t border-dashed px-5 py-3">
          <p className="text-muted-foreground font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
            Matching sections
          </p>
          <ul className="mt-2 space-y-1.5">
            {visibleMatches.map((heading) => (
              <li key={heading.id}>
                <Link
                  href={`/guides/${guide.slug}#${heading.id}`}
                  className="text-foreground hover:text-primary group/match flex items-start justify-between gap-2 text-xs leading-snug font-medium hover:underline"
                >
                  <span className="min-w-0">{heading.text}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-3 shrink-0 transition-transform duration-150 group-hover/match:translate-x-0.5 group-hover/match:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
          {hiddenMatchCount > 0 && (
            <p className="text-muted-foreground mt-2 font-mono text-[10px]">
              +{hiddenMatchCount} more{" "}
              {hiddenMatchCount === 1 ? "section" : "sections"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
