"use client";

import type { ReactNode } from "react";

import { useSchool } from "@/hooks/use-school";

export function SchoolEditionSections({
  scc,
  general,
}: {
  scc: ReactNode;
  general: ReactNode;
}) {
  const { school } = useSchool();

  return <>{school?.edition === "scc" ? scc : general}</>;
}
