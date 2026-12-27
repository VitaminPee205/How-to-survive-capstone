import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.04em] text-balance",
  {
    variants: {
      variant: {
        default: "border-border bg-muted text-foreground",
        secondary: "border-primary/25 bg-secondary text-secondary-foreground",
        coral: "border-coral/30 bg-coral-wash text-accent-foreground",
        outline: "border-border bg-card text-muted-foreground",
        plan: "border-phase-plan/30 bg-phase-plan/10 text-phase-plan",
        build: "border-phase-build/30 bg-phase-build/10 text-phase-build",
        document: "border-phase-document/35 bg-phase-document/12 text-phase-document",
        defend: "border-phase-defend/30 bg-phase-defend/10 text-phase-defend",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
