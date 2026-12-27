import type { ReactNode } from "react";

export function Figure({
  caption,
  children,
}: {
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-8">
      <div className="border-border bg-background overflow-hidden rounded-xl border">
        {children}
      </div>
      {caption && (
        <figcaption className="text-muted-foreground mt-2 text-center font-mono text-xs leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
