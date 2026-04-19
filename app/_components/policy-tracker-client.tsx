"use client";

import { useState } from "react";

import { FilterBar, FilterChipGroup, FilterSelect } from "@/app/_components/filter-bar";
import { UpdateCard } from "@/app/_components/update-card";
import { policyUpdates } from "@/app/_lib/data";

const audienceOptions = [
  { label: "All audiences", value: "all" },
  { label: "Workers", value: "Workers" },
  { label: "Green Card", value: "Green Card" },
  { label: "Citizenship", value: "Citizenship" },
  { label: "F-1 / OPT", value: "F-1 / OPT" },
  { label: "Visa Stamping", value: "Visa Stamping" },
];

const sourceOptions = [
  { label: "All sources", value: "all" },
  { label: "USCIS", value: "USCIS" },
  { label: "DOS", value: "DOS" },
  { label: "Federal Register", value: "Federal Register" },
];

const urgencyOptions = [
  { label: "Any urgency", value: "all" },
  { label: "High", value: "High" },
  { label: "Medium", value: "Medium" },
  { label: "Low", value: "Low" },
];

const statusOptions = [
  { label: "Any label", value: "all" },
  { label: "Proposed", value: "Proposed" },
  { label: "Final", value: "Final" },
  { label: "Effective", value: "Effective" },
  { label: "Alert", value: "Alert" },
  { label: "Guidance", value: "Guidance" },
];

export function PolicyTrackerClient() {
  const [audience, setAudience] = useState("all");
  const [sourceAgency, setSourceAgency] = useState("all");
  const [urgency, setUrgency] = useState("all");
  const [statusLabel, setStatusLabel] = useState("all");

  const visibleUpdates = policyUpdates.filter((update) => {
    const audienceMatch =
      audience === "all" || update.audienceTags.includes(audience as never);
    const sourceMatch =
      sourceAgency === "all" || update.sourceAgency === sourceAgency;
    const urgencyMatch = urgency === "all" || update.urgency === urgency;
    const statusMatch = statusLabel === "all" || update.statusLabel === statusLabel;

    return audienceMatch && sourceMatch && urgencyMatch && statusMatch;
  });

  return (
    <div className="space-y-6">
      <FilterBar
        title="Filter policy updates"
        description="Browse by audience, source, urgency, or status label to quickly narrow down which changes are likely to matter."
      >
        <FilterChipGroup
          label="Audience"
          options={audienceOptions}
          value={audience}
          onChange={setAudience}
        />
        <FilterChipGroup
          label="Source"
          options={sourceOptions}
          value={sourceAgency}
          onChange={setSourceAgency}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <FilterSelect
            label="Urgency"
            options={urgencyOptions}
            value={urgency}
            onChange={setUrgency}
          />
          <FilterSelect
            label="Status label"
            options={statusOptions}
            value={statusLabel}
            onChange={setStatusLabel}
          />
        </div>
      </FilterBar>

      <section aria-live="polite" className="grid gap-4 lg:grid-cols-2">
        {visibleUpdates.length ? (
          visibleUpdates.map((update) => <UpdateCard key={update.id} update={update} />)
        ) : (
          <div className="rounded-[28px] border border-[var(--line)] bg-white p-6 text-sm leading-7 text-slate-600 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] lg:col-span-2">
            No mocked updates match that combination yet. A future ingestion
            pipeline can expand the tracker with more granular filtering and
            official-source coverage.
          </div>
        )}
      </section>
    </div>
  );
}
