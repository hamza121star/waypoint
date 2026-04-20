"use client";

import { useState } from "react";

import { useLanguage } from "@/app/_components/language-provider";

const STORAGE_KEY = "waypoint-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  const { copy } = useLanguage();
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" &&
    document.documentElement.dataset.theme === "dark"
      ? "dark"
      : "light",
  );

  function toggleTheme() {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-sm font-medium text-slate-700 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.45)] transition hover:border-slate-300 hover:text-slate-950 sm:h-auto sm:w-auto sm:gap-2 sm:px-3 sm:py-2"
      aria-label={copy.theme.buttonLabel}
      aria-pressed={theme === "dark"}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 2.75a.75.75 0 0 1 .75.75v1.04a.75.75 0 0 1-1.5 0V3.5a.75.75 0 0 1 .75-.75Zm0 16.71a.75.75 0 0 1 .75.75v1.04a.75.75 0 0 1-1.5 0v-1.04a.75.75 0 0 1 .75-.75Zm9.25-8.21a.75.75 0 0 1-.75.75h-1.04a.75.75 0 0 1 0-1.5h1.04a.75.75 0 0 1 .75.75ZM4.54 12a.75.75 0 0 1-.75.75H2.75a.75.75 0 0 1 0-1.5h1.04a.75.75 0 0 1 .75.75Zm14.2-5.7a.75.75 0 0 1 0 1.06l-.74.73a.75.75 0 0 1-1.06-1.06l.73-.73a.75.75 0 0 1 1.07 0ZM7.07 17.97a.75.75 0 0 1 0 1.06l-.73.74a.75.75 0 1 1-1.06-1.06l.73-.74a.75.75 0 0 1 1.06 0ZM18.73 17.97a.75.75 0 0 1 1.06 0l.74.74a.75.75 0 0 1-1.06 1.06l-.74-.74a.75.75 0 0 1 0-1.06ZM7.07 6.3a.75.75 0 0 1-1.06 0l-.74-.73A.75.75 0 1 1 6.33 4.5l.74.73a.75.75 0 0 1 0 1.07ZM12.08 6.5a5.5 5.5 0 1 0 5.42 6.43.75.75 0 0 1 1.28-.39 4.75 4.75 0 1 1-6.7-6.71Z" />
        </svg>
      </span>
      <span className="hidden xl:inline">{copy.theme.buttonText}</span>
    </button>
  );
}
