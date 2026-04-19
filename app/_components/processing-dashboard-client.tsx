"use client";

import { useState } from "react";

import { useLanguage } from "@/app/_components/language-provider";
import { FilterBar, FilterSelect } from "@/app/_components/filter-bar";
import { ProcessingTable } from "@/app/_components/processing-table";
import { processingRecords } from "@/app/_lib/data";
import { formatDisplayDate, getTrendLabel } from "@/app/_lib/helpers";

function getUniqueOptions(values: string[]) {
  return ["all", ...new Set(values)];
}

export function ProcessingDashboardClient() {
  const { copy, locale } = useLanguage();
  const [form, setForm] = useState("all");
  const [category, setCategory] = useState("all");
  const [office, setOffice] = useState("all");

  const filteredRecords = processingRecords.filter((record) => {
    const formMatch = form === "all" || record.form === form;
    const categoryMatch = category === "all" || record.category === category;
    const officeMatch = office === "all" || record.office === office;

    return formMatch && categoryMatch && officeMatch;
  });

  const recordsToShow = filteredRecords.length ? filteredRecords : processingRecords;
  const featuredRecord = recordsToShow[0];
  const fastestRecord = recordsToShow.reduce((fastest, current) =>
    current.currentEstimateMonths < fastest.currentEstimateMonths ? current : fastest,
  );
  const slowestRecord = recordsToShow.reduce((slowest, current) =>
    current.currentEstimateMonths > slowest.currentEstimateMonths ? current : slowest,
  );
  const freshestRecord = recordsToShow.reduce((freshest, current) =>
    current.lastUpdated > freshest.lastUpdated ? current : freshest,
  );

  return (
    <div className="space-y-6">
      <FilterBar
        title={copy.processing.filterTitle}
        description={copy.processing.filterDescription}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <FilterSelect
            label={copy.processing.formLabel}
            options={getUniqueOptions(processingRecords.map((record) => record.form)).map(
              (value) => ({
                label: value === "all" ? copy.common.allForms : value,
                value,
              }),
            )}
            value={form}
            onChange={setForm}
          />
          <FilterSelect
            label={copy.processing.categoryLabel}
            options={getUniqueOptions(
              processingRecords.map((record) => record.category),
            ).map((value) => ({
              label: value === "all" ? copy.common.allCategories : value,
              value,
            }))}
            value={category}
            onChange={setCategory}
          />
          <FilterSelect
            label={copy.processing.officeLabel}
            options={getUniqueOptions(
              processingRecords.map((record) => record.office),
            ).map((value) => ({
              label: value === "all" ? copy.common.allOffices : value,
              value,
            }))}
            value={office}
            onChange={setOffice}
          />
        </div>
      </FilterBar>

      <div className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-[28px] border border-[var(--line)] bg-white p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold text-slate-500">{copy.processing.featuredEstimate}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {featuredRecord.currentEstimateLabel}
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {featuredRecord.form} / {featuredRecord.category}
          </p>
          <p className="mt-3 text-sm font-medium text-slate-800">
            {copy.common.trendVsPrior}:{" "}
            {getTrendLabel(featuredRecord, {
              steady: copy.common.steady,
              monthAbbrev: copy.common.monthAbbrev,
            })}
          </p>
        </article>

        <article className="rounded-[28px] border border-[var(--line)] bg-white p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold text-slate-500">{copy.processing.fastest}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {fastestRecord.currentEstimateLabel}
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {fastestRecord.form} / {fastestRecord.category}
          </p>
          <p className="mt-3 text-sm font-medium text-slate-800">
            {copy.common.office}: {fastestRecord.office}
          </p>
        </article>

        <article className="rounded-[28px] border border-[var(--line)] bg-white p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold text-slate-500">{copy.processing.slowest}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {slowestRecord.currentEstimateLabel}
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            {slowestRecord.form} / {slowestRecord.category}
          </p>
          <p className="mt-3 text-sm font-medium text-slate-800">
            {copy.common.lastUpdated}: {formatDisplayDate(freshestRecord.lastUpdated, locale)}
          </p>
        </article>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="theme-card rounded-[28px] border border-[var(--line)] p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-slate-950">
            {copy.processing.currentTimingContext}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {copy.processing.currentTimingContextDescription}
          </p>
          <div className="mt-5 space-y-3">
            {recordsToShow.slice(0, 3).map((record) => (
              <article
                key={record.id}
                className="rounded-[22px] border border-[var(--line)] bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      {record.form}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {record.category}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    {record.currentEstimateLabel}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {record.office}
                </p>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {copy.common.trendVsPrior}:{" "}
                  {getTrendLabel(record, {
                    steady: copy.common.steady,
                    monthAbbrev: copy.common.monthAbbrev,
                  })}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="theme-card rounded-[28px] border border-[var(--line)] p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-slate-950">
            {copy.processing.readCarefully}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {copy.processing.readCarefullyBody}
          </p>
          <div className="mt-5 rounded-[22px] bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-950">{copy.common.featuredNote}</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">{featuredRecord.note}</p>
          </div>
          <div className="mt-5 rounded-[22px] bg-[var(--accent-soft)] p-4">
            <p className="text-sm font-semibold text-[var(--accent)]">
              {copy.processing.lastUpdatedInView}
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              {formatDisplayDate(freshestRecord.lastUpdated, locale)}
            </p>
          </div>
        </section>
      </div>

      <ProcessingTable records={recordsToShow} />
    </div>
  );
}
