import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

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
        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs font-semibold transition-colors"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        Back to the guide
      </Link>

      <div className="border-border-strong bg-card mt-5 overflow-hidden rounded-xl border-2">
        <div className="riso-registration-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-3">
            <h1 className="font-display text-3xl font-black tracking-tight">{title}</h1>
            <Badge variant="secondary">{badge}</Badge>
          </div>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            {description}
          </p>

          <div className="mt-6">{children}</div>

          {footer ? (
            <div className="border-border mt-6 border-t border-dashed pt-5 text-sm">
              {footer}
            </div>
          ) : null}
        </div>
      </div>

      <p className="text-muted-foreground mt-4 flex items-start gap-2 text-xs leading-relaxed">
        <ShieldCheck
          aria-hidden="true"
          className="text-primary mt-0.5 size-3.5 shrink-0"
        />
        Accounts save your profile and saved guides. Quiz answers stay in this browser.
      </p>
    </div>
  );
}

export function AuthFormSkeleton() {
  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="bg-muted h-10 w-full animate-pulse rounded-lg" />
      <div className="bg-muted h-10 w-full animate-pulse rounded-lg" />
      <div className="bg-primary/20 h-10 w-full animate-pulse rounded-lg" />
    </div>
  );
}
