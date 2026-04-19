import type { Metadata } from "next";

import { OverviewCardGrid } from "@/app/_components/overview-card-grid";
import { PageIntro } from "@/app/_components/page-intro";
import { ProcessingTable } from "@/app/_components/processing-table";
import { Timeline } from "@/app/_components/timeline";
import {
  citizenshipOverview,
  citizenshipTimeline,
  processingRecords,
} from "@/app/_lib/data";

export const metadata: Metadata = {
  title: "Citizenship",
};

export default function CitizenshipPage() {
  const n400Records = processingRecords.filter((record) => record.form === "N-400");
  const featuredRecord = n400Records[0];

  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="citizenship"
        eyebrow="Citizenship"
        title="Follow the N-400 journey with a simpler view of the steps that applicants actually experience."
        description="This page turns naturalization into a clear sequence: filing, biometrics, interview, civics testing, oath, and local office timing patterns."
      />

      <OverviewCardGrid
        title="N-400 overview"
        description="Citizenship cases are strongly shaped by field-office workflow, interview staffing, and how quickly oath ceremonies are scheduled."
        items={citizenshipOverview}
        columns="md:grid-cols-3"
      />

      <Timeline
        title="Naturalization timeline"
        description="A practical, applicant-friendly summary of the common steps in a naturalization case."
        items={citizenshipTimeline}
      />

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="theme-card rounded-[28px] border border-[var(--line)] p-5 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight text-slate-950">
            Field-office snapshot
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Field-office timing is easier to understand as a direct comparison
            than as a chart. This keeps the emphasis on what office is moving
            faster, what looks slower, and what was updated most recently.
          </p>
          <div className="mt-5 space-y-3">
            {n400Records.map((record) => (
              <article
                key={record.id}
                className="rounded-[22px] border border-[var(--line)] bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      {record.office}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {record.currentEstimateLabel} current estimate
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                    {record.priorEstimateLabel} prior
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {record.note}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm font-medium text-slate-800">
            Featured office in this view: {featuredRecord.office}
          </p>
        </section>
        <ProcessingTable records={n400Records} />
      </section>
    </div>
  );
}
