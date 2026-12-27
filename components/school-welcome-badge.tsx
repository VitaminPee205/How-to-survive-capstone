"use client";

import { GraduationCap } from "lucide-react";

import { useSchool } from "@/hooks/use-school";

export function SchoolWelcomeBadge() {
  const { school } = useSchool();
  const label = school
    ? `Unofficial field manual · ${school.shortName ?? school.name} · ${school.place}`
    : "Unofficial field manual for capstone students";

  return (
    <span className="text-muted-foreground inline-flex max-w-full items-center gap-2 font-mono text-xs font-medium">
      <GraduationCap aria-hidden="true" className="text-primary size-3.5 shrink-0" />
      <span className="min-w-0 truncate" title={school ? label : undefined}>
        {label}
      </span>
    </span>
  );
}
