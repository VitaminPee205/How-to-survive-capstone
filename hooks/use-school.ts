"use client";

import { useCallback } from "react";

import type { School } from "@/content/schools";
import { useLocalStorage } from "@/hooks/use-local-storage";

const SCHOOL_KEY = "csg:school:v1";
const PROMPT_KEY = "csg:school-prompt:v1";

function isSchool(value: unknown): value is School {
  if (typeof value !== "object" || value === null) return false;

  const school = value as Record<string, unknown>;

  return (
    typeof school.id === "string" &&
    typeof school.name === "string" &&
    school.name.trim().length > 0 &&
    typeof school.place === "string" &&
    school.place.trim().length > 0 &&
    (school.edition === "scc" || school.edition === "general")
  );
}

export function useSchool() {
  const {
    value: storedSchool,
    setValue: setStoredSchool,
    hydrated,
  } = useLocalStorage<School | null>(SCHOOL_KEY, null);
  const { value: storedPromptDismissed, setValue: setStoredPromptDismissed } =
    useLocalStorage<boolean>(PROMPT_KEY, false);

  const setSchool = useCallback(
    (next: School) => {
      setStoredSchool(next);
    },
    [setStoredSchool],
  );

  const dismissPrompt = useCallback(() => {
    setStoredPromptDismissed(true);
  }, [setStoredPromptDismissed]);

  return {
    school: isSchool(storedSchool) ? storedSchool : null,
    setSchool,
    promptDismissed: storedPromptDismissed === true,
    dismissPrompt,
    hydrated,
  };
}
