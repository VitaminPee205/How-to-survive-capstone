"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { cn } from "@/lib/utils";

export function BookmarkButton({
  slug,
  title,
  className,
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  const { isBookmarked, toggle, hydrated } = useBookmarks();
  const saved = hydrated && isBookmarked(slug);

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-pressed={saved}
      onClick={() => toggle(slug)}
      title={saved ? `Remove ${title} from saved guides` : `Save ${title}`}
      className={cn("rounded-full", className)}
    >
      {saved ? (
        <BookmarkCheck aria-hidden="true" className="text-primary size-4" />
      ) : (
        <Bookmark aria-hidden="true" className="size-4" />
      )}
      <span>{saved ? "Saved" : "Save"}</span>
    </Button>
  );
}
