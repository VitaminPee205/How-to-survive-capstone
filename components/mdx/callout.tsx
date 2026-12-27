import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, Target } from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutType = "note" | "tip" | "warning" | "reality";

const calloutStyles: Record<
  CalloutType,
  { container: string; header: string; icon: typeof Info; label: string }
> = {
  note: {
    container: "border-border bg-background",
    header: "text-foreground",
    icon: Info,
    label: "Field Note",
  },
  tip: {
    container: "border-primary/30 bg-secondary/55",
    header: "text-secondary-foreground",
    icon: Lightbulb,
    label: "Practical Tip",
  },
  warning: {
    container: "border-phase-document/35 bg-phase-document/8",
    header: "text-phase-document",
    icon: AlertTriangle,
    label: "Watch Out",
  },
  reality: {
    container: "border-coral/35 bg-coral-wash",
    header: "text-accent-foreground",
    icon: Target,
    label: "Reality Check",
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
      className={cn("not-prose my-6 rounded-xl border p-4 sm:p-5", style.container)}
    >
      <p
        className={cn(
          "flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase",
          style.header,
        )}
      >
        <Icon aria-hidden="true" className="size-3.5" />
        {title ?? style.label}
      </p>
      <div className="text-foreground/95 [&_a]:text-primary mt-2 text-sm leading-relaxed [&_a]:font-semibold [&_a]:underline [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </aside>
  );
}
