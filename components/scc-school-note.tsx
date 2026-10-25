"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

import { useSchool } from "@/hooks/use-school";

export function SccSchoolNote() {
  const { school } = useSchool();

  if (!school || school.edition === "scc") return null;

  return (
    <div className="border-border bg-muted/40 text-muted-foreground mt-4 rounded-2xl border p-4 text-sm leading-relaxed">
      <p className="flex items-start gap-2">
        <GraduationCap
          aria-hidden="true"
          className="text-primary mt-0.5 size-4 shrink-0"
        />
        <span>
          <span className="text-foreground font-medium">
            You selected {school.name} · {school.place}.
          </span>{" "}
          The SCC IT edition follows Saint Columban College&apos;s BSIT format. Use the
          general standards track for your school&apos;s documents.
        </span>
      </p>
      <Link
        href="/standards"
        className="text-primary mt-2 ml-6 inline-flex items-center gap-1 text-xs font-medium hover:underline"
      >
        Open the general standards track
        <ArrowRight aria-hidden="true" className="size-3" />
      </Link>
    </div>
  );
}
