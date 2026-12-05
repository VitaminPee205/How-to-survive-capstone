"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

import { useAuthUser } from "@/hooks/use-auth-user";
import type { Heading } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MobileGuideToc({ headings }: { headings: Heading[] }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  if (headings.length === 0) return null;

  return (
    <details
      ref={detailsRef}
      className="border-border bg-card mt-6 rounded-xl border p-4 lg:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium">
        <span>On this page ({headings.length} sections)</span>
        <ChevronDown aria-hidden="true" className="size-4" />
      </summary>
      <ul className="mt-3 space-y-2 text-sm">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "pl-4" : undefined}>
            <a
              href={`#${heading.id}`}
              onClick={() => {
                if (detailsRef.current) {
                  detailsRef.current.open = false;
                }
              }}
              className="text-muted-foreground hover:text-foreground hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function DesktopGuideToc({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const { user } = useAuthUser();

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-96px 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  return (
    <div className="sticky top-24">
      <p className="text-muted-foreground text-xs font-semibold tracking-[0.12em] uppercase">
        On this page
      </p>
      <nav aria-label="Table of contents" className="mt-3">
        <ul className="border-border space-y-1.5 border-l pl-3.5 text-sm">
          {headings.length === 0 && (
            <li className="text-muted-foreground text-xs">
              This guide has no sections yet.
            </li>
          )}
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li
                key={heading.id}
                className={heading.level === 3 ? "pl-3" : undefined}
              >
                <a
                  href={`#${heading.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-md py-1 leading-snug transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-border bg-muted/40 text-muted-foreground mt-6 rounded-xl border p-3.5 text-xs leading-relaxed">
        <p className="text-foreground font-medium">Keep it handy</p>
        <p className="mt-1">
          {user
            ? "Saved guides sync automatically to your profile."
            : "Saved guides stay in this browser."}
        </p>
      </div>
    </div>
  );
}
