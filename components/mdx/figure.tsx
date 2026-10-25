import type { ReactNode } from "react";

export function Figure({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <figure className="not-prose my-8">
      <div className="border-border bg-card overflow-hidden rounded-2xl border">
        {children}
      </div>
      {caption && (
        <figcaption className="text-muted-foreground mt-2 text-center text-xs leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
