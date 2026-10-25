import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

import { PillarIcon } from "@/components/content-icons";
import { Badge } from "@/components/ui/badge";
import { phaseMeta } from "@/content/phases";
import { pillarMeta } from "@/content/pillars";
import type { GuideSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GuideCard({
  guide,
  className,
  showPillar = true,
}: {
  guide: GuideSummary;
  className?: string;
  showPillar?: boolean;
}) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className={cn(
        "group border-border bg-card hover:border-primary/35 focus-visible:ring-ring focus-visible:ring-offset-background flex h-full flex-col rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge variant={guide.phase}>{phaseMeta[guide.phase].name}</Badge>
        <span className="text-muted-foreground inline-flex items-center gap-1 text-[11px]">
          <Clock aria-hidden="true" className="size-3" />
          {guide.readingTime} min
        </span>
      </div>

      <h3 className="group-hover:text-primary mt-4 font-serif text-xl leading-snug font-semibold tracking-tight transition-colors">
        {guide.title}
      </h3>

      <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
        {guide.description}
      </p>

      <div className="border-border text-muted-foreground mt-5 flex items-center justify-between border-t pt-3 text-xs">
        {showPillar ? (
          <span className="inline-flex items-center gap-1.5">
            <PillarIcon pillar={guide.pillar} className="size-3.5" />
            {pillarMeta[guide.pillar].name}
          </span>
        ) : (
          <span />
        )}
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>
    </Link>
  );
}
