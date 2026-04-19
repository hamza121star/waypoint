"use client";

import Link from "next/link";

import { useLanguage } from "@/app/_components/language-provider";
import { siteName } from "@/app/_lib/data";

export function Hero() {
  const { copy } = useLanguage();

  return (
    <section className="waypoint-rise theme-hero relative overflow-hidden rounded-[40px] border border-white/70 px-6 py-8 shadow-[0_28px_80px_-44px_rgba(15,23,42,0.55)] sm:px-8 sm:py-12">
      <div className="max-w-4xl">
        <div className="absolute -left-10 top-14 h-40 w-40 rounded-full bg-[rgba(86,120,255,0.14)] blur-3xl" />
        <div className="absolute right-0 top-0 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(86,120,255,0.8),transparent)]" />
        <div className="inline-flex rounded-full border border-white bg-white/72 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[var(--accent-strong)]">
          {copy.hero.badge}
        </div>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          {copy.hero.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {copy.hero.description}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#journey-guide"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            {copy.hero.primaryCta}
          </Link>
          <Link
            href="/processing-times"
            className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
          >
            {copy.hero.secondaryCta}
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {copy.hero.steps.map((step, index) => (
            <div
              key={`${siteName}-step-${index + 1}`}
              className="rounded-[24px] border border-white/80 bg-white/74 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                0{index + 1}
              </p>
              <p className="mt-2 text-sm font-medium leading-7 text-slate-700">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
