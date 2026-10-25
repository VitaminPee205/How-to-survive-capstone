import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <span className="border-border bg-card text-primary flex size-14 items-center justify-center rounded-2xl border shadow-sm">
        <Compass aria-hidden="true" className="size-6" />
      </span>
      <p className="text-muted-foreground mt-6 font-mono text-xs tracking-[0.2em] uppercase">
        404 · off the roadmap
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        This page is not in the scope
      </h1>
      <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed">
        The link may be outdated, or the guide may have moved. Start from the roadmap and
        you will find the right phase.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Button asChild className="rounded-full">
          <Link href="/roadmap">
            Open the roadmap
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" className="rounded-full">
          <Link href="/guides">Browse all guides</Link>
        </Button>
      </div>
    </div>
  );
}
