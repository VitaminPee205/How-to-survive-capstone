"use client";

import { GraduationCap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useSchool } from "@/hooks/use-school";

export function SchoolWelcomeBadge() {
  const { school } = useSchool();
  const label = school
    ? `Unofficial field guide · ${school.shortName ?? school.name} · ${school.place}`
    : "Unofficial field guide for capstone students";

  return (
    <Badge variant="outline" className="max-w-full gap-2 py-1">
      <GraduationCap aria-hidden="true" className="size-3 shrink-0" />
      <span className="min-w-0 truncate" title={school ? label : undefined}>
        {label}
      </span>
    </Badge>
  );
}
