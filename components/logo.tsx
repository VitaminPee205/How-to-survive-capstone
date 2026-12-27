import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group focus-visible:ring-ring focus-visible:ring-offset-background inline-flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="border-border-strong bg-spine relative flex h-8 items-center overflow-hidden rounded-md border px-2 font-mono text-[11px] font-bold tracking-[0.08em] text-white"
      >
        <span className="bg-spine-accent absolute inset-y-0 left-0 w-1.5" />
        <span className="pl-1.5">CSG</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-extrabold tracking-tight sm:text-[17px]">
          Capstone Survival
        </span>
        <span className="text-muted-foreground mt-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase">
          Field Bindery
        </span>
      </span>
    </Link>
  );
}
