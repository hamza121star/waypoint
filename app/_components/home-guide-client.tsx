"use client";

import Link from "next/link";
import { useState } from "react";

import {
  journeyProfiles,
  policyUpdates,
  processingRecords,
} from "@/app/_lib/data";
import type { AudienceTag } from "@/app/_lib/types";

export function HomeGuideClient() {
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceTag>("Green Card");

  const selectedProfile = journeyProfiles.find(
    (profile) => profile.audience === selectedAudience,
  )!;

  const relevantUpdates = policyUpdates
    .filter((update) => update.audienceTags.includes(selectedAudience))
    .slice(0, 2);

  const relevantRecords = processingRecords.filter(
    (record) =>
      record.audienceTag === selectedAudience ||
      (selectedAudience === "Workers" && record.audienceTag === "Green Card"),
  );

  const featuredRecord = relevantRecords[0];
  const timingCards = relevantRecords.slice(0, 3);

  return (
    <section className="space-y-5">
      <div className="theme-panel rounded-[36px] border border-white/80 p-6 shadow-[0_24px_70px_-44px_rgba(15,23,42,0.45)] sm:p-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Start here
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Choose the path you want to follow.
          </h2>
          <p className="mt-3 text-base leading-8 text-slate-600">
            Waypoint keeps the opening decision simple: pick the immigration
            track that best matches your situation, then we surface the most
            relevant policy changes and timing signals instead of throwing every
            module at you on day one.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {journeyProfiles.map((profile) => {
            const active = profile.audience === selectedAudience;

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setSelectedAudience(profile.audience)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-transparent bg-[var(--accent-strong)] text-white shadow-[0_16px_28px_-20px_rgba(15,23,42,0.7)]"
                    : "border-[var(--line)] bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                {profile.audience}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="theme-card-soft rounded-[28px] border border-white/80 p-5 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.42)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Selected journey
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {selectedProfile.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {selectedProfile.intro}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-800">
              {selectedProfile.focus}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              If you have been refreshing several official pages and still
              feeling unsure what actually matters, this view is meant to lower
              that effort and give you a steadier starting point.
            </p>
          </article>

          <article className="theme-panel-strong rounded-[28px] border border-[var(--line)] p-5 text-white shadow-[0_16px_36px_-34px_rgba(15,23,42,0.55)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
              What to watch
            </p>
            <p className="mt-3 text-lg font-semibold tracking-tight">
              {selectedProfile.keySignal}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Processing focus: {selectedProfile.trendLabel}
            </p>
            <Link
              href={selectedProfile.href}
              className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Open this journey
            </Link>
          </article>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2 xl:items-stretch">
        <section className="theme-panel flex h-full flex-col rounded-[32px] border border-white/80 p-6 shadow-[0_20px_55px_-40px_rgba(15,23,42,0.35)]">
          <div className="flex min-h-20 items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Relevant now
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                A short list of updates that are most likely to matter for the
                path you picked.
              </p>
            </div>
            <Link
              href="/policy-tracker"
              className="text-sm font-semibold text-[var(--accent)] transition hover:text-blue-700"
            >
              See all updates
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 md:auto-rows-fr">
            {relevantUpdates.map((update) => (
              <article
                key={update.id}
                className="flex h-full flex-col rounded-[22px] border border-white bg-white/90 p-4 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.45)]"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
                    {update.sourceAgency}
                  </span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent)]">
                    {update.statusLabel}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-950">
                  {update.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {update.summary}
                </p>
                <p className="mt-4 text-sm font-medium text-slate-800">
                  {update.actionNeeded}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-5 rounded-[22px] border border-white/80 bg-white/70 px-4 py-3 text-sm leading-7 text-slate-600">
            The goal here is not to make every update feel urgent. It is to
            help you spot the ones most likely to change how you plan next.
          </div>
        </section>

        <section className="theme-panel flex h-full flex-col rounded-[32px] border border-white/80 p-6 shadow-[0_20px_55px_-40px_rgba(15,23,42,0.35)]">
          {featuredRecord ? (
            <>
              <div className="flex min-h-20 items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                    Timing snapshot
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    A compact read of current wait-time summaries with labels
                    that explain why each number matters.
                  </p>
                </div>
                <Link
                  href="/processing-times"
                  className="text-sm font-semibold text-[var(--accent)] transition hover:text-blue-700"
                >
                  Full dashboard
                </Link>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {timingCards.map((record) => (
                  <article
                    key={record.id}
                    className="flex h-full flex-col rounded-[22px] border border-white bg-white/90 p-4 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.45)]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Typical form to watch
                    </p>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-slate-950">
                      {record.form}
                    </h3>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                      {record.currentEstimateLabel}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {record.category}
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.14em] text-slate-500">
                      {record.office}
                    </p>
                    <p className="mt-4 text-sm font-medium text-slate-800">
                      Last updated {record.lastUpdated}
                    </p>
                  </article>
                ))}
              </div>

              <p className="mt-5 rounded-[22px] border border-white/80 bg-white/70 px-4 py-3 text-sm leading-7 text-slate-600">
                Official times vary by case facts, staffing, transfers, and
                agency methodology. Waypoint summarizes them for readability so
                you can stay oriented without constantly second-guessing what
                you&apos;re seeing.
              </p>
            </>
          ) : (
            <article className="rounded-[24px] border border-[var(--line)] bg-white p-5">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Timing snapshot
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Not every journey has a clean public processing-time dataset.
                For visa stamping, Waypoint focuses more on DOS alerts,
                appointment policy changes, and interview readiness guidance.
              </p>
              <Link
                href="/policy-tracker"
                className="mt-5 inline-flex rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                View policy tracker instead
              </Link>
            </article>
          )}
        </section>
      </div>
    </section>
  );
}
