import type { ReactNode } from "react";
import { Target } from "lucide-react";

export function KeyTakeaway({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose border-primary/20 bg-primary/5 my-8 rounded-2xl border p-5">
      <p className="text-primary flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase">
        <Target aria-hidden="true" className="size-3.5" />
        Key takeaway
      </p>
      <div className="mt-2 text-base leading-relaxed font-medium [&_p:first-child]:mt-0 [&_p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
