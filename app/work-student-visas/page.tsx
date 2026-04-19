import type { Metadata } from "next";

import { OverviewCardGrid } from "@/app/_components/overview-card-grid";
import { PageIntro } from "@/app/_components/page-intro";
import { UpdateCard } from "@/app/_components/update-card";
import {
  policyUpdates,
  studentVisaOverview,
  workVisaOverview,
} from "@/app/_lib/data";

export const metadata: Metadata = {
  title: "Work & Student Visas",
};

export default function WorkStudentVisasPage() {
  const workUpdates = policyUpdates.filter((update) =>
    update.audienceTags.includes("Workers"),
  );
  const studentUpdates = policyUpdates.filter((update) =>
    update.audienceTags.includes("F-1 / OPT"),
  );
  const recentHighlights = policyUpdates.filter(
    (update) =>
      update.audienceTags.includes("Workers") ||
      update.audienceTags.includes("F-1 / OPT") ||
      update.audienceTags.includes("Visa Stamping"),
  );

  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="workStudent"
        eyebrow="Work & Student Visas"
        title="Keep work visas, F-1 status, OPT, STEM OPT, and stamping updates in one place."
        description="Workers and students often need both USCIS filing context and DOS interview context. This page splits those tracks while still showing where they intersect."
      />

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <OverviewCardGrid
            title="H-1B and work visas"
            description="A high-level view of the worker path, including filing expectations, extension timing, and consular considerations."
            items={workVisaOverview}
            columns="md:grid-cols-1"
          />
          <div className="space-y-4">
            {workUpdates.slice(0, 3).map((update) => (
              <UpdateCard key={update.id} update={update} compact />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <OverviewCardGrid
            title="F-1 / OPT / STEM OPT"
            description="A calmer read of student-focused updates around practical training, status maintenance, and employer reporting."
            items={studentVisaOverview}
            columns="md:grid-cols-1"
          />
          <div className="space-y-4">
            {studentUpdates.slice(0, 3).map((update) => (
              <UpdateCard key={update.id} update={update} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            What changed recently
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
            Recent worker and student updates often overlap with travel planning,
            employer coordination, and interview preparation. This area is set up
            to become a high-signal digest later.
          </p>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {recentHighlights.slice(0, 4).map((update) => (
            <UpdateCard key={update.id} update={update} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
