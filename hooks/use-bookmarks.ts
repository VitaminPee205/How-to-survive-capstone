"use client";

import { useCallback, useEffect, useRef } from "react";

import { useAuthUser } from "@/hooks/use-auth-user";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { createClient } from "@/lib/supabase/client";

export const BOOKMARKS_STORAGE_KEY = "csg:bookmarks:v1";

export function useBookmarks() {
  const { value, setValue, hydrated } = useLocalStorage<string[]>(
    BOOKMARKS_STORAGE_KEY,
    [],
  );
  const { user } = useAuthUser();
  const localRef = useRef(value);

  useEffect(() => {
    localRef.current = value;
  }, [value]);

  useEffect(() => {
    if (!user || !hydrated) return;

    const userId = user.id;
    const supabase = createClient();
    let active = true;

    async function syncBookmarks() {
      const { data, error } = await supabase
        .from("bookmarks")
        .select("guide_slug")
        .eq("user_id", userId);

      if (!active || error) return;

      const remote = (data ?? []).map((row) => row.guide_slug as string);
      const local = localRef.current;
      const merged = Array.from(new Set([...local, ...remote]));

      if (merged.length !== local.length) {
        setValue(merged);
      }

      const localOnly = local.filter((slug) => !remote.includes(slug));

      if (localOnly.length > 0) {
        await supabase
          .from("bookmarks")
          .upsert(localOnly.map((slug) => ({ user_id: userId, guide_slug: slug })));
      }
    }

    void syncBookmarks();

    return () => {
      active = false;
    };
  }, [hydrated, setValue, user]);

  const toggle = useCallback(
    async (slug: string) => {
      const saved = value.includes(slug);

      setValue((previous) =>
        saved
          ? previous.filter((item) => item !== slug)
          : Array.from(new Set([...previous, slug])),
      );

      if (!user) return;

      const supabase = createClient();

      if (saved) {
        await supabase
          .from("bookmarks")
          .delete()
          .eq("user_id", user.id)
          .eq("guide_slug", slug);
      } else {
        await supabase.from("bookmarks").upsert({ user_id: user.id, guide_slug: slug });
      }
    },
    [setValue, user, value],
  );

  const isBookmarked = useCallback((slug: string) => value.includes(slug), [value]);

  return { bookmarks: value, hydrated, toggle, isBookmarked };
}
