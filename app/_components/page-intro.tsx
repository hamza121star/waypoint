"use client";

import { useLanguage } from "@/app/_components/language-provider";
import type { PageIntroKey } from "@/app/_lib/i18n";

export function PageIntro({
  eyebrow,
  title,
  description,
  translationKey,
}: {
  eyebrow: string;
  title: string;
  description: string;
  translationKey?: PageIntroKey;
}) {
  const { pageIntro } = useLanguage();
  const localized = translationKey ? pageIntro[translationKey] : null;

  return (
    <section>
      <div className="theme-panel relative overflow-hidden rounded-[36px] border border-white/70 px-6 py-8 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.45)] sm:px-8 sm:py-10">
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(79,112,255,0.7),transparent)]" />
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          {localized?.eyebrow ?? eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {localized?.title ?? title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          {localized?.description ?? description}
        </p>
      </div>
    </section>
  );
}
