import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, Target } from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutType = "note" | "tip" | "warning" | "reality";

const calloutStyles: Record<
  CalloutType,
  { container: string; icon: typeof Info; label: string }
> = {
  note: {
    container: "border-border bg-muted/50",
    icon: Info,
    label: "Note",
  },
  tip: {
    container: "border-primary/25 bg-primary/5",
    icon: Lightbulb,
    label: "Tip",
  },
  warning: {
    container: "border-phase-document/30 bg-phase-document/5",
    icon: AlertTriangle,
    label: "Watch out",
  },
  reality: {
    container: "border-phase-defend/25 bg-phase-defend/5",
    icon: Target,
    label: "Reality check",
  },
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const style = calloutStyles[type];
  const Icon = style.icon;

  return (
    <aside
      className={cn("not-prose my-6 rounded-2xl border p-4 sm:p-5", style.container)}
    >
      <p className="text-foreground/70 flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
        <Icon aria-hidden="true" className="size-3.5" />
        {title ?? style.label}
      </p>
      <div className="text-foreground/90 [&_a]:text-primary mt-2 text-sm leading-relaxed [&_a]:font-medium [&_a]:underline [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </aside>
  );
}
