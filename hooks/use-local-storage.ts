"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

const STORAGE_EVENT = "csg-storage";

function subscribeToHydration() {
  return () => {};
}

function useHydrated() {
  return useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [initial] = useState(initialValue);

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      function handleStorage(event: StorageEvent) {
        if (event.key === key) onStoreChange();
      }

      window.addEventListener("storage", handleStorage);
      window.addEventListener(STORAGE_EVENT, onStoreChange);

      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(STORAGE_EVENT, onStoreChange);
      };
    },
    [key],
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const getServerSnapshot = useCallback(() => null, []);

  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useHydrated();

  const value = useMemo(() => {
    if (!hydrated || raw === null) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }, [hydrated, initial, raw]);

  const setStoredValue = useCallback(
    (next: T | ((previous: T) => T)) => {
      let previous = initial;

      try {
        const current = window.localStorage.getItem(key);
        if (current !== null) previous = JSON.parse(current) as T;
      } catch {
        // Fall back to the initial value when storage is unavailable.
      }

      const resolved =
        typeof next === "function" ? (next as (current: T) => T)(previous) : next;

      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // Keep the in-memory snapshot usable even if storage rejects the write.
      }

      window.dispatchEvent(new Event(STORAGE_EVENT));
    },
    [initial, key],
  );

  return { value, setValue: setStoredValue, hydrated };
}
