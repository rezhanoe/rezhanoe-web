"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.theme = dark ? "dark" : "light";
  }
  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="grid size-9 place-items-center rounded-md text-muted-foreground transition hover:bg-tint hover:text-foreground active:scale-95">
      <Moon className="size-4 dark:hidden" />
      <Sun className="hidden size-4 dark:block" />
    </button>
  );
}
