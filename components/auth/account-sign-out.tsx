"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { BOOKMARKS_STORAGE_KEY } from "@/hooks/use-bookmarks";
import { createClient } from "@/lib/supabase/client";

export function AccountSignOut() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signOut();

    try {
      window.localStorage.removeItem(BOOKMARKS_STORAGE_KEY);
    } catch {
      // The sign-out still succeeds when storage is unavailable.
    }

    router.push("/");
    router.refresh();
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleSignOut}
      disabled={loading}
      className="rounded-full"
    >
      {loading ? "Signing out..." : "Sign out"}
    </Button>
  );
}
