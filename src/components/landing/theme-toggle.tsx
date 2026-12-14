"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { THEME_BAR_COLOR as BAR_COLOR, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Switches between dark (the default) and light mode, and remembers the choice on this device. */
export function ThemeToggle({ className }: { className?: string }) {
  // Null until mounted: the server can't know the visitor's choice, so the icon appears after hydration.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggle() {
    const next: Theme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;
    // Switch every colour at once instead of letting each card fade on its own timer.
    root.classList.add("theme-switching");
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    void root.offsetHeight; // Apply the new colours before transitions come back.
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR_COLOR[next]);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode or storage blocked: the switch still works for this visit.
    }
    setTheme(next);
  }

  const toLight = theme !== "light";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={toLight ? "Switch to light mode" : "Switch to dark mode"}
      title={toLight ? "Light mode" : "Dark mode"}
      className={cn(
        "inline-grid size-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:text-fg",
        className,
      )}
    >
      {theme === null ? (
        <span className="size-5" aria-hidden="true" />
      ) : toLight ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}
