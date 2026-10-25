"use client";

import { GraduationCap } from "lucide-react";

import { useSchool } from "@/hooks/use-school";

export function SchoolGeneralNote() {
  const { school } = useSchool();

  if (!school || school.edition === "scc") return null;

  return (
    <div className="border-border bg-muted/40 text-muted-foreground mt-5 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed">
      <GraduationCap aria-hidden="true" className="text-primary mt-0.5 size-4 shrink-0" />
      <span>
        <span className="text-foreground font-medium">
          You selected {school.name} · {school.place}.
        </span>{" "}
        The SCC IT edition is specific to Saint Columban College. This general track is
        designed to adapt to your school&apos;s required format.
      </span>
    </div>
  );
}
