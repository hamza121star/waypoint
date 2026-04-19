"use client";

import { useLanguage } from "@/app/_components/language-provider";
import type { PolicyUpdate } from "@/app/_lib/types";
import {
  formatDisplayDate,
  getStatusClasses,
  getUrgencyClasses,
} from "@/app/_lib/helpers";

export function UpdateCard({
  update,
  compact = false,
}: {
  update: PolicyUpdate;
  compact?: boolean;
}) {
  const { copy, locale } = useLanguage();

  return (
    <article className="theme-panel rounded-[30px] border border-white/80 p-5 shadow-[0_20px_55px_-38px_rgba(15,23,42,0.35)]">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span
          className={`rounded-full px-2.5 py-1 ring-1 ${getUrgencyClasses(update.urgency)}`}
        >
          {copy.urgencyLabels[update.urgency]} {copy.common.prioritySuffix}
        </span>
        <span className={`rounded-full px-2.5 py-1 ${getStatusClasses(update.statusLabel)}`}>
          {copy.statusLabels[update.statusLabel]}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
          {update.sourceAgency}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-950">
        {update.title}
      </h3>

      <dl className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <dt className="font-medium text-slate-950">{copy.common.published}</dt>
          <dd>{formatDisplayDate(update.publishedDate, locale)}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-950">{copy.common.effective}</dt>
          <dd>{formatDisplayDate(update.effectiveDate, locale)}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-medium text-slate-950">{copy.common.impactedAudience}</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {update.audienceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {copy.audiences[tag]}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      <p className="mt-5 text-sm leading-7 text-slate-600">{update.summary}</p>

      {!compact ? (
        <div className="mt-5 rounded-[20px] bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            {copy.common.whatThisMeans}
          </p>
          <p className="mt-2 text-sm leading-7 text-slate-700">{update.actionNeeded}</p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          {update.updateType}
        </span>
        <a
          href={update.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-[var(--accent)] transition hover:text-blue-700"
        >
          {copy.common.viewOfficialSource}
        </a>
      </div>
    </article>
  );
}
