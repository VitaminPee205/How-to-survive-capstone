"use client";

import { useCallback } from "react";

import { useLocalStorage } from "@/hooks/use-local-storage";

const BOOKMARKS_STORAGE_KEY = "csg:bookmarks:v1";

export function useBookmarks() {
  const { value, setValue, hydrated } = useLocalStorage<string[]>(
    BOOKMARKS_STORAGE_KEY,
    [],
  );

  const toggle = useCallback(
    (slug: string) => {
      setValue((previous) =>
        previous.includes(slug)
          ? previous.filter((item) => item !== slug)
          : [...previous, slug],
      );
    },
    [setValue],
  );

  const isBookmarked = useCallback((slug: string) => value.includes(slug), [value]);

  return { bookmarks: value, hydrated, toggle, isBookmarked };
}
