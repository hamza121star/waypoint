"use client";

import { languageOptions } from "@/app/_lib/i18n";
import type { AppLanguage } from "@/app/_lib/types";
import { useLanguage } from "@/app/_components/language-provider";

export function LanguageSelect({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { language, setLanguage, copy } = useLanguage();

  return (
    <label
      className={`grid gap-1 text-sm font-medium text-slate-700 ${
        compact ? "min-w-[7.25rem] sm:min-w-[8rem]" : "min-w-[11rem]"
      }`}
    >
      {!compact ? <span className="sr-only">{copy.language.label}</span> : null}
      <span className="sr-only">{copy.language.label}</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as AppLanguage)}
        aria-label={copy.language.label}
        className={`max-w-full rounded-full border border-[var(--line)] bg-white/82 text-slate-700 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.45)] transition hover:border-slate-300 hover:text-slate-950 ${
          compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"
        }`}
      >
        {languageOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
