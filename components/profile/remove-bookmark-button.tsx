"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookmarkX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BOOKMARKS_STORAGE_KEY } from "@/hooks/use-bookmarks";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { createClient } from "@/lib/supabase/client";

export function RemoveBookmarkButton({ slug, title }: { slug: string; title: string }) {
  const router = useRouter();
  const { setValue } = useLocalStorage<string[]>(BOOKMARKS_STORAGE_KEY, []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRemove() {
    setLoading(true);
    setError("");

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Your session expired. Log in again.");
      setLoading(false);
      return;
    }

    const { error: deleteError } = await supabase
      .from("bookmarks")
      .delete()
      .eq("user_id", user.id)
      .eq("guide_slug", slug);

    if (deleteError) {
      setError(deleteError.message);
      setLoading(false);
      return;
    }

    setValue((previous) => previous.filter((item) => item !== slug));
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={handleRemove}
        disabled={loading}
        aria-label={`Remove ${title} from saved guides`}
        className="text-muted-foreground hover:text-foreground rounded-full"
      >
        <BookmarkX aria-hidden="true" className="size-3.5" />
        {loading ? "Removing..." : "Remove"}
      </Button>
      {error ? (
        <p role="alert" className="text-destructive max-w-48 text-right text-[11px]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
