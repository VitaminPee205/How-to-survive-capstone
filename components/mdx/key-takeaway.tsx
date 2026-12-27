import type { ReactNode } from "react";
import { Target } from "lucide-react";

export function KeyTakeaway({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose border-t-primary border-border bg-secondary/45 my-8 border border-t-4 p-5">
      <p className="text-primary flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase">
        <Target aria-hidden="true" className="size-3.5" />
        Key Takeaway
      </p>
      <div className="mt-2 text-base leading-relaxed font-semibold [&_p:first-child]:mt-0 [&_p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
