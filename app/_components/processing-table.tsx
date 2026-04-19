"use client";

import { useLanguage } from "@/app/_components/language-provider";
import type { ProcessingRecord } from "@/app/_lib/types";
import {
  formatDisplayDate,
  getTrendLabel,
  getTrendTone,
} from "@/app/_lib/helpers";

export function ProcessingTable({ records }: { records: ProcessingRecord[] }) {
  const { copy, locale } = useLanguage();

  return (
    <section className="theme-card rounded-[28px] border border-[var(--line)] p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-slate-950">
          {copy.common.comparisonTable}
        </h2>
        <p className="text-sm leading-7 text-slate-600">
          {copy.common.comparisonTableDescription}
        </p>
      </div>

      <div className="mt-5 space-y-4 md:hidden">
        {records.map((record) => (
          <article
            key={record.id}
            className="rounded-[22px] border border-[var(--line)] bg-slate-50 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-950">
                  {record.form}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{record.category}</p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                {record.currentEstimateLabel}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
              <div>
                <dt className="font-medium text-slate-950">{copy.common.office}</dt>
                <dd>{record.office}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-950">{copy.common.trend}</dt>
                <dd className={getTrendTone(record)}>
                  {getTrendLabel(record, {
                    steady: copy.common.steady,
                    monthAbbrev: copy.common.monthAbbrev,
                  })}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="font-medium text-slate-950">{copy.common.lastUpdated}</dt>
                <dd>{formatDisplayDate(record.lastUpdated, locale)}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-5 hidden overflow-hidden rounded-[24px] border border-[var(--line)] md:block">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50">
            <tr className="text-slate-600">
              <th className="px-4 py-3 font-semibold">{copy.common.form}</th>
              <th className="px-4 py-3 font-semibold">{copy.common.category}</th>
              <th className="px-4 py-3 font-semibold">{copy.common.office}</th>
              <th className="px-4 py-3 font-semibold">{copy.common.current}</th>
              <th className="px-4 py-3 font-semibold">{copy.common.trend}</th>
              <th className="px-4 py-3 font-semibold">{copy.common.lastUpdated}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-4 py-4 font-semibold text-slate-950">
                  {record.form}
                </td>
                <td className="px-4 py-4 text-slate-700">{record.category}</td>
                <td className="px-4 py-4 text-slate-700">{record.office}</td>
                <td className="px-4 py-4 text-slate-950">
                  {record.currentEstimateLabel}
                </td>
                <td className={`px-4 py-4 font-medium ${getTrendTone(record)}`}>
                  {getTrendLabel(record, {
                    steady: copy.common.steady,
                    monthAbbrev: copy.common.monthAbbrev,
                  })}
                </td>
                <td className="px-4 py-4 text-slate-700">
                  {formatDisplayDate(record.lastUpdated, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
