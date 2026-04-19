"use client";

import { useState } from "react";

import { useLanguage } from "@/app/_components/language-provider";
import { FilterBar, FilterChipGroup, FilterSelect } from "@/app/_components/filter-bar";
import { UpdateCard } from "@/app/_components/update-card";
import { policyUpdates } from "@/app/_lib/data";

export function PolicyTrackerClient() {
  const { copy } = useLanguage();
  const [audience, setAudience] = useState("all");
  const [sourceAgency, setSourceAgency] = useState("all");
  const [urgency, setUrgency] = useState("all");
  const [statusLabel, setStatusLabel] = useState("all");

  const audienceOptions = [
    { label: copy.common.allAudiences, value: "all" },
    { label: copy.audiences.Workers, value: "Workers" },
    { label: copy.audiences["Green Card"], value: "Green Card" },
    { label: copy.audiences.Citizenship, value: "Citizenship" },
    { label: copy.audiences["F-1 / OPT"], value: "F-1 / OPT" },
    { label: copy.audiences["Visa Stamping"], value: "Visa Stamping" },
  ];

  const sourceOptions = [
    { label: copy.common.allSources, value: "all" },
    { label: "USCIS", value: "USCIS" },
    { label: "DOS", value: "DOS" },
    { label: "Federal Register", value: "Federal Register" },
  ];

  const urgencyOptions = [
    { label: copy.common.anyUrgency, value: "all" },
    { label: copy.urgencyLabels.High, value: "High" },
    { label: copy.urgencyLabels.Medium, value: "Medium" },
    { label: copy.urgencyLabels.Low, value: "Low" },
  ];

  const statusOptions = [
    { label: copy.common.anyLabel, value: "all" },
    { label: copy.statusLabels.Proposed, value: "Proposed" },
    { label: copy.statusLabels.Final, value: "Final" },
    { label: copy.statusLabels.Effective, value: "Effective" },
    { label: copy.statusLabels.Alert, value: "Alert" },
    { label: copy.statusLabels.Guidance, value: "Guidance" },
  ];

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
        title={copy.policyTracker.filterTitle}
        description={copy.policyTracker.filterDescription}
      >
        <FilterChipGroup
          label={copy.policyTracker.audienceLabel}
          options={audienceOptions}
          value={audience}
          onChange={setAudience}
        />
        <FilterChipGroup
          label={copy.policyTracker.sourceLabel}
          options={sourceOptions}
          value={sourceAgency}
          onChange={setSourceAgency}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <FilterSelect
            label={copy.policyTracker.urgencyLabel}
            options={urgencyOptions}
            value={urgency}
            onChange={setUrgency}
          />
          <FilterSelect
            label={copy.policyTracker.statusLabel}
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
            {copy.policyTracker.noResults}
          </div>
        )}
      </section>
    </div>
  );
}
