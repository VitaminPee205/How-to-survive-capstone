export function SupabaseSetupNotice() {
  return (
    <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground rounded-2xl border p-4 text-sm leading-relaxed">
      <p className="text-foreground font-medium">Supabase is not configured yet.</p>
      <p className="mt-2">
        Add these values to <code className="text-foreground text-xs">.env.local</code>,
        then restart the dev server:
      </p>
      <div className="border-border bg-background mt-3 space-y-1 rounded-xl border p-3 font-mono text-[11px]">
        <p className="break-all">NEXT_PUBLIC_SUPABASE_URL=...</p>
        <p className="break-all">NEXT_PUBLIC_SUPABASE_ANON_KEY=...</p>
      </div>
      <p className="mt-3">
        Copy the Project URL and anon/public key from Supabase → Project Settings → API.
        Never put the service-role key in the browser.
      </p>
    </div>
  );
}
