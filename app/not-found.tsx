import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <div className="border-t-coral border-border bg-card w-full border border-t-4 p-8 sm:p-10">
        <h1 className="font-display text-4xl font-black tracking-tight sm:text-5xl">
          This page is not in the scope
        </h1>
        <p className="text-muted-foreground mx-auto mt-3 max-w-md text-sm leading-relaxed">
          The link may be outdated, or the guide may have moved. Start from the roadmap
          and you will find the right phase.
        </p>
        <div className="mt-4">
          <Badge variant="coral">404 · OFF THE ROADMAP</Badge>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Button asChild>
            <Link href="/roadmap">
              Open the roadmap
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/guides">Browse all guides</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
