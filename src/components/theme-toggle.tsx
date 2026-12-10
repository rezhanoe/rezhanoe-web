"use client";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.theme = dark ? "dark" : "light";
  }
  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="rounded border border-line px-2 py-1 text-muted hover:text-foreground">
      <span className="dark:hidden">☾</span>
      <span className="hidden dark:inline">☀</span>
    </button>
  );
}
