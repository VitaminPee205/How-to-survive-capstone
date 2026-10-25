import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function AuthShell({
  badge,
  title,
  description,
  children,
  footer,
}: {
  badge: string;
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm transition-colors"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to the guide
      </Link>

      <div className="border-border bg-card mt-6 rounded-3xl border p-6 shadow-sm sm:p-8">
        <Badge variant="outline" className="gap-1.5">
          <UserRound aria-hidden="true" className="size-3" />
          {badge}
        </Badge>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
          {description}
        </p>

        <div className="mt-6">{children}</div>

        {footer ? (
          <div className="border-border mt-6 border-t pt-5 text-sm">{footer}</div>
        ) : null}
      </div>

      <p className="text-muted-foreground mt-4 flex items-start gap-2 text-xs leading-relaxed">
        <ShieldCheck
          aria-hidden="true"
          className="text-primary mt-0.5 size-3.5 shrink-0"
        />
        Accounts handle sign-in only. Your school, saved guides, and quiz answers stay in
        this browser.
      </p>
    </div>
  );
}

export function AuthFormSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="bg-muted h-10 w-full animate-pulse rounded-xl" />
      <div className="bg-muted h-10 w-full animate-pulse rounded-xl" />
      <div className="bg-primary/20 h-10 w-full animate-pulse rounded-full" />
    </div>
  );
}
