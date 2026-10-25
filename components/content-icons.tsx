import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  ClipboardList,
  Code,
  Compass,
  FileText,
  Hammer,
  Map,
  Presentation,
  ShieldCheck,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { Phase, Pillar, RoleId } from "@/lib/types";

const pillarIcons: Record<Pillar, LucideIcon> = {
  process: Compass,
  technical: Code,
  team: Users,
  docs: FileText,
};

const phaseIcons: Record<Phase, LucideIcon> = {
  plan: Map,
  build: Hammer,
  document: BookOpen,
  defend: Presentation,
};

const roleIcons: Record<RoleId, LucideIcon> = {
  "project-manager": ClipboardList,
  developer: Code,
  qa: ShieldCheck,
};

export function PillarIcon({
  pillar,
  className,
}: {
  pillar: Pillar;
  className?: string;
}) {
  const Icon = pillarIcons[pillar];
  return <Icon aria-hidden="true" className={cn("size-4", className)} />;
}

export function PhaseIcon({ phase, className }: { phase: Phase; className?: string }) {
  const Icon = phaseIcons[phase];
  return <Icon aria-hidden="true" className={cn("size-4", className)} />;
}

export function RoleIcon({ role, className }: { role: RoleId; className?: string }) {
  const Icon = roleIcons[role];
  return <Icon aria-hidden="true" className={cn("size-4", className)} />;
}
