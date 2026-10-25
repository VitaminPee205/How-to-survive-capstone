export function DetailSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-live="polite" className="animate-pulse">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">
        <div className="bg-muted h-3 w-40 rounded" />
        <div className="bg-muted mt-8 h-5 w-24 rounded-full" />
        <div className="bg-muted mt-4 h-12 w-3/4 max-w-2xl rounded" />
        <div className="bg-muted mt-4 h-4 w-full max-w-xl rounded" />
        <div className="bg-muted mt-2 h-4 w-5/6 max-w-lg rounded" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="space-y-3">
            <div className="bg-muted/60 h-28 rounded-2xl" />
            <div className="bg-muted/60 h-28 rounded-2xl" />
            <div className="bg-muted/60 h-28 rounded-2xl" />
          </div>
          <div className="space-y-3">
            <div className="bg-muted/60 h-28 rounded-2xl" />
            <div className="bg-muted/60 h-24 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
