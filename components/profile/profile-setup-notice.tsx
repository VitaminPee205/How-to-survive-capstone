export function ProfileSetupNotice() {
  return (
    <div className="border-phase-document/30 bg-phase-document/5 text-muted-foreground rounded-2xl border p-5 text-sm leading-relaxed">
      <p className="text-foreground font-medium">Profile tables are not set up yet.</p>
      <p className="mt-2">
        Run{" "}
        <code className="text-foreground text-xs break-all">
          supabase/migrations/0001_profiles_and_bookmarks.sql
        </code>{" "}
        in the Supabase SQL Editor, then reload this page.
      </p>
      <p className="mt-2">
        It creates the <code className="text-xs">profiles</code> and{" "}
        <code className="text-xs">bookmarks</code> tables, enables Row Level Security, and
        adds a profile for every existing user.
      </p>
    </div>
  );
}
