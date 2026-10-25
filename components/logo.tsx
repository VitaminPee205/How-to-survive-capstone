import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group focus-visible:ring-ring focus-visible:ring-offset-background flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className,
      )}
    >
      <span className="border-border bg-card group-hover:border-primary/40 flex size-9 items-center justify-center rounded-xl border shadow-sm transition-colors">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-primary size-5"
        >
          <path d="M4 19.5V6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5Z" />
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 22H20v-5" />
          <path d="M9 8.5h6" />
          <path d="M9 12h4" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-semibold tracking-tight">Capstone</span>{" "}
        <span className="text-muted-foreground mt-0.5 text-[10px] font-medium tracking-[0.2em] uppercase">
          Survival Guide
        </span>
      </span>
    </Link>
  );
}
