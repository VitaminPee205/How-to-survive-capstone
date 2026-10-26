"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  useLayoutEffect(() => {
    try {
      const theme = window.localStorage.getItem("theme");
      if (theme !== "dark" && theme !== "light") return;

      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.style.colorScheme = theme;
    } catch {
      // Keep the server-rendered theme when storage is unavailable.
    }
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.style.colorScheme = next ? "dark" : "light";

    try {
      window.localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // The theme still applies for this page even when storage is unavailable.
    }
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="rounded-full"
    >
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      <Moon aria-hidden="true" className="block size-4 dark:hidden" />
    </Button>
  );
}
