"use client";

import { useState } from "react";

import { OverviewCardGrid } from "@/app/_components/overview-card-grid";
import { Timeline } from "@/app/_components/timeline";
import { UpdateCard } from "@/app/_components/update-card";
import { policyUpdates } from "@/app/_lib/data";
import type { OverviewCardItem, TimelineItem } from "@/app/_lib/types";

type GreenCardPathId = "eb1" | "eb2" | "eb2-niw" | "eb3" | "other-eb";
type ChargeabilityId =
  | "all-chargeability"
  | "china-mainland-born"
  | "india"
  | "mexico"
  | "philippines";

const chargeabilityOptions: Array<{
  id: ChargeabilityId;
  label: string;
  bulletinColumn: string;
}> = [
  {
    id: "all-chargeability",
    label: "All Chargeability Areas Except Those Listed",
    bulletinColumn: "All Chargeability Areas Except Those Listed",
  },
  {
    id: "china-mainland-born",
    label: "China-mainland born",
    bulletinColumn: "China-mainland born",
  },
  { id: "india", label: "India", bulletinColumn: "India" },
  { id: "mexico", label: "Mexico", bulletinColumn: "Mexico" },
  { id: "philippines", label: "Philippines", bulletinColumn: "Philippines" },
];

const greenCardPaths: Record<
  GreenCardPathId,
  {
    label: string;
    officialName: string;
    visaBulletinCategory: string;
    setupSummary: string;
    overview: OverviewCardItem[];
    timeline: TimelineItem[];
    note: string;
  }
> = {
  eb1: {
    label: "EB-1",
    officialName: "Employment-Based First Preference (EB-1)",
    visaBulletinCategory: "Employment-Based 1st",
    setupSummary:
      "EB-1 usually avoids the PERM labor certification stage, but the path still depends on the exact subcategory and on visa bulletin availability.",
    overview: [
      {
        id: "eb1-category",
        title: "Category fit",
        label: "Preference",
        stat: "EB-1 priority worker",
        description:
          "EB-1 cases can fall under extraordinary ability, outstanding professor or researcher, or certain multinational executive or manager classifications.",
      },
      {
        id: "eb1-petition",
        title: "I-140 petition",
        label: "Petition stage",
        stat: "Often first major filing",
        description:
          "The immigrant petition stage is usually Form I-140, with filing posture depending on the exact EB-1 subcategory.",
      },
      {
        id: "eb1-bulletin",
        title: "Visa bulletin",
        label: "Availability",
        stat: "Employment-Based 1st",
        description:
          "Even when the petition path is more direct, the visa bulletin still controls filing or final approval timing by chargeability column.",
      },
      {
        id: "eb1-aos",
        title: "Final processing",
        label: "Last major stage",
        stat: "Adjustment or consular processing",
        description:
          "Once eligible, the case moves into adjustment of status with USCIS or immigrant visa processing abroad.",
      },
    ],
    timeline: [
      {
        id: "eb1-step-1",
        stage: "Confirm the right EB-1 subcategory",
        timeframe: "Starting point",
        summary:
          "Clarify whether the case is EB-1A, EB-1B, or EB-1C because the evidence model and filing structure change by subcategory.",
        note: "This matters early because the rest of the strategy depends on it.",
      },
      {
        id: "eb1-step-2",
        stage: "Prepare the immigrant petition stage",
        timeframe: "Petition preparation",
        summary:
          "Assemble the record for Form I-140 and line up the employer or self-petition posture required by the selected EB-1 subcategory.",
        note: "The petition is often the center of the case for EB-1 applicants.",
      },
      {
        id: "eb1-step-3",
        stage: "Track visa bulletin availability",
        timeframe: "Ongoing",
        summary:
          "Monitor the Employment-Based 1st row under the correct chargeability column to know when the final green card stage can move.",
        note: "Chargeability still matters even when the petition is strong.",
      },
      {
        id: "eb1-step-4",
        stage: "Complete the final green card stage",
        timeframe: "When eligible",
        summary:
          "File or complete adjustment of status with USCIS, or proceed through immigrant visa processing if the case is handled abroad.",
        note: "This is where background checks, medicals, and final adjudication come into play.",
      },
    ],
    note:
      "EB-1 often feels simpler on paper, but category fit and evidence quality still drive the experience.",
  },
  eb2: {
    label: "EB-2",
    officialName:
      "Employment-Based Second Preference (EB-2) for advanced degree professionals or persons of exceptional ability",
    visaBulletinCategory: "Employment-Based 2nd",
    setupSummary:
      "EB-2 often follows the classic worker-sponsored path: labor certification where required, then Form I-140, then the final green card stage when the priority date is current.",
    overview: [
      {
        id: "eb2-category",
        title: "Category fit",
        label: "Preference",
        stat: "Advanced degree or exceptional ability",
        description:
          "EB-2 is typically used for advanced degree professionals or people who qualify through exceptional ability criteria.",
      },
      {
        id: "eb2-perm",
        title: "PERM labor certification",
        label: "Prerequisite stage",
        stat: "Usually required",
        description:
          "In many employer-sponsored EB-2 cases, the labor certification stage comes before the immigrant petition stage unless an exception applies.",
      },
      {
        id: "eb2-i140",
        title: "I-140 petition",
        label: "Petition stage",
        stat: "Employer-filed in many cases",
        description:
          "After the prerequisite stage is ready, the immigrant petition is usually filed on Form I-140.",
      },
      {
        id: "eb2-bulletin",
        title: "Visa bulletin watch",
        label: "Availability",
        stat: "Employment-Based 2nd",
        description:
          "Chargeability and priority date determine when the final filing or approval stage can move forward.",
      },
    ],
    timeline: [
      {
        id: "eb2-step-1",
        stage: "Confirm EB-2 category fit",
        timeframe: "Starting point",
        summary:
          "Clarify whether the case is based on advanced degree eligibility, exceptional ability, or another EB-2 basis before investing in the full path.",
        note: "Getting the category right early prevents wasted time later.",
      },
      {
        id: "eb2-step-2",
        stage: "Complete the labor certification stage",
        timeframe: "Often first long step",
        summary:
          "For many employer-sponsored cases, PERM recruitment and labor certification are the first major gate before the immigrant petition can be filed.",
        note: "This stage is often one of the longest and most document-heavy.",
      },
      {
        id: "eb2-step-3",
        stage: "File the immigrant petition",
        timeframe: "After prerequisite approval",
        summary:
          "The case moves into the Form I-140 stage once the filing basis is ready and the employer or category requirements are met.",
        note: "Premium processing may affect this part of the journey.",
      },
      {
        id: "eb2-step-4",
        stage: "Track the visa bulletin and final stage",
        timeframe: "Ongoing until current",
        summary:
          "Monitor the Employment-Based 2nd row for the correct chargeability column, then move into adjustment or consular processing when eligible.",
        note: "This is often the most emotionally uncertain stretch for applicants.",
      },
    ],
    note:
      "For many applicants, EB-2 feels like a waiting game. The point of this page is to make that wait easier to understand.",
  },
  "eb2-niw": {
    label: "EB-2 NIW",
    officialName:
      "Employment-Based Second Preference with a National Interest Waiver (EB-2 NIW)",
    visaBulletinCategory: "Employment-Based 2nd",
    setupSummary:
      "A national interest waiver stays within the EB-2 visa bulletin line, but asks that the job offer and labor certification requirement be waived.",
    overview: [
      {
        id: "niw-category",
        title: "Category fit",
        label: "Preference",
        stat: "EB-2 with NIW request",
        description:
          "NIW is not its own visa bulletin category. It is an EB-2 path where the applicant requests a waiver tied to national interest.",
      },
      {
        id: "niw-perm",
        title: "Labor certification",
        label: "Waiver request",
        stat: "Requested to be waived",
        description:
          "A national interest waiver asks that the job offer and labor certification requirement be waived, rather than completed in the usual way.",
      },
      {
        id: "niw-i140",
        title: "I-140 petition",
        label: "Petition stage",
        stat: "May be self-petitioned",
        description:
          "The immigrant petition stage is still Form I-140, and NIW applicants may self-petition.",
      },
      {
        id: "niw-bulletin",
        title: "Visa bulletin watch",
        label: "Availability",
        stat: "Employment-Based 2nd",
        description:
          "Priority date and chargeability still control when the final green card stage can move, even in a self-petitioned case.",
      },
    ],
    timeline: [
      {
        id: "niw-step-1",
        stage: "Confirm NIW strategy",
        timeframe: "Starting point",
        summary:
          "Clarify whether the case truly fits a national interest waiver approach before building the filing strategy around self-petitioning.",
        note: "This is where many applicants need the clearest strategic framing.",
      },
      {
        id: "niw-step-2",
        stage: "Prepare the I-140 record",
        timeframe: "Main petition stage",
        summary:
          "Build the petition record around the NIW standard and the supporting evidence that shows why the waiver request should be granted.",
        note: "The immigrant petition becomes the core of the case here.",
      },
      {
        id: "niw-step-3",
        stage: "Track the EB-2 visa bulletin line",
        timeframe: "Ongoing",
        summary:
          "NIW still uses the Employment-Based 2nd visa bulletin row, so chargeability and priority date continue to shape the timeline.",
        note: "This is an easy detail for applicants to miss.",
      },
      {
        id: "niw-step-4",
        stage: "Move into the final green card stage",
        timeframe: "When current",
        summary:
          "Once eligible, the case can move into adjustment of status with USCIS or immigrant visa processing abroad.",
        note: "The waiver affects the path, not the need for final eligibility and visa availability.",
      },
    ],
    note:
      "NIW applicants often carry uncertainty alone because the path is less standardized. Waypoint is meant to make the structure easier to see.",
  },
  eb3: {
    label: "EB-3",
    officialName:
      "Employment-Based Third Preference (EB-3) for skilled workers, professionals, and other workers",
    visaBulletinCategory: "Employment-Based 3rd or Employment-Based Other Workers",
    setupSummary:
      "EB-3 commonly follows the worker-sponsored path, but applicants still need to know whether they are in the main EB-3 line or the separate Other Workers row.",
    overview: [
      {
        id: "eb3-category",
        title: "Category fit",
        label: "Preference",
        stat: "Skilled worker, professional, or other worker",
        description:
          "The exact EB-3 subcategory matters because Other Workers follows a separate visa bulletin row.",
      },
      {
        id: "eb3-perm",
        title: "PERM labor certification",
        label: "Prerequisite stage",
        stat: "Usually required",
        description:
          "Many EB-3 cases start with the labor certification stage before the immigrant petition can be filed.",
      },
      {
        id: "eb3-i140",
        title: "I-140 petition",
        label: "Petition stage",
        stat: "Employer-filed in many cases",
        description:
          "After the prerequisite filing basis is ready, the immigrant petition stage usually proceeds on Form I-140.",
      },
      {
        id: "eb3-bulletin",
        title: "Visa bulletin watch",
        label: "Availability",
        stat: "EB-3 or Other Workers row",
        description:
          "Priority date, chargeability, and subcategory determine which line the applicant should actually monitor.",
      },
    ],
    timeline: [
      {
        id: "eb3-step-1",
        stage: "Confirm the exact EB-3 line",
        timeframe: "Starting point",
        summary:
          "Clarify whether the case belongs in skilled worker, professional, or Other Workers because the visa bulletin treatment is not always the same.",
        note: "This detail shapes expectations for the waiting period.",
      },
      {
        id: "eb3-step-2",
        stage: "Complete the labor certification stage",
        timeframe: "First major step",
        summary:
          "For many cases, PERM labor certification is the long prerequisite stage before the immigrant petition can be filed.",
        note: "Applicants often feel the timeline first here.",
      },
      {
        id: "eb3-step-3",
        stage: "File the immigrant petition",
        timeframe: "After prerequisite approval",
        summary:
          "Once the filing basis is ready, the case moves through the Form I-140 petition stage.",
        note: "This can be faster or slower depending on the filing choices available.",
      },
      {
        id: "eb3-step-4",
        stage: "Track the correct visa bulletin row",
        timeframe: "Ongoing until current",
        summary:
          "Monitor the right EB-3 or Other Workers row under the correct chargeability column before the final processing stage can move.",
        note: "This is the piece most likely to change month to month.",
      },
    ],
    note:
      "EB-3 applicants often need the most help understanding why the visa bulletin line matters so much. This layout is meant to make that easier.",
  },
  "other-eb": {
    label: "Other EB paths",
    officialName:
      "Other employment-based paths, such as EB-4 special immigrants and EB-5 immigrant investors",
    visaBulletinCategory: "Employment-Based 4th or Employment-Based 5th",
    setupSummary:
      "Not every employment-based green card case follows the PERM-to-I-140 worker journey, so this view clarifies that difference rather than forcing those paths into the same map.",
    overview: [
      {
        id: "other-eb-category",
        title: "Category fit",
        label: "Preference",
        stat: "EB-4 or EB-5",
        description:
          "These categories have distinct statutory rules and should not be mapped the same way as EB-1, EB-2, or EB-3 worker cases.",
      },
      {
        id: "other-eb-petition",
        title: "Petition structure",
        label: "Petition stage",
        stat: "Different forms and rules",
        description:
          "For example, EB-4 commonly involves Form I-360 and EB-5 follows the immigrant investor petition structure.",
      },
      {
        id: "other-eb-bulletin",
        title: "Visa bulletin watch",
        label: "Availability",
        stat: "EB-4 or EB-5 row",
        description:
          "Chargeability and visa bulletin availability still matter, but the case structure differs from the worker-sponsored path.",
      },
      {
        id: "other-eb-final",
        title: "Final processing",
        label: "Last major stage",
        stat: "Adjustment or consular processing",
        description:
          "The case still ends in the final green card stage, but the eligibility road into it is different.",
      },
    ],
    timeline: [
      {
        id: "other-eb-step-1",
        stage: "Identify the correct employment-based preference",
        timeframe: "Starting point",
        summary:
          "Confirm whether the case truly belongs in EB-4 or EB-5 rather than trying to map it onto the worker-sponsored categories.",
        note: "This avoids false assumptions about PERM or Form I-140.",
      },
      {
        id: "other-eb-step-2",
        stage: "Follow the category-specific petition path",
        timeframe: "Main petition stage",
        summary:
          "Use the petition structure that actually applies to the category, such as I-360 or the EB-5 filing path.",
        note: "The evidence model is category-specific here.",
      },
      {
        id: "other-eb-step-3",
        stage: "Track the matching visa bulletin row",
        timeframe: "Ongoing",
        summary:
          "Monitor the correct employment-based preference row under the applicant’s chargeability column.",
        note: "The visa bulletin still shapes timing even though the path is different.",
      },
      {
        id: "other-eb-step-4",
        stage: "Complete final green card processing",
        timeframe: "When eligible",
        summary:
          "Move through adjustment of status with USCIS or immigrant visa processing abroad once the case is eligible to proceed.",
        note: "The closing stage is familiar even when the entry path is not.",
      },
    ],
    note:
      "This view is here to keep the app accurate. Not every employment-based path should be squeezed into the same worker roadmap.",
  },
};

export function GreenCardJourneyClient() {
  const [selectedPath, setSelectedPath] = useState<GreenCardPathId>("eb2");
  const [selectedChargeability, setSelectedChargeability] =
    useState<ChargeabilityId>("all-chargeability");

  const path = greenCardPaths[selectedPath];
  const chargeability = chargeabilityOptions.find(
    (item) => item.id === selectedChargeability,
  )!;

  const relevantUpdates = policyUpdates
    .filter((update) => update.audienceTags.includes("Green Card"))
    .slice(0, 2);

  return (
    <div className="space-y-8">
      <section className="theme-panel rounded-[36px] border border-white/80 p-6 shadow-[0_24px_70px_-44px_rgba(15,23,42,0.45)] sm:p-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Journey setup
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Set your category first, then read the journey in order.
          </h2>
          <p className="mt-3 text-base leading-8 text-slate-600">
            Employment-based cases can feel overwhelming because people are often
            tracking petitions, visa bulletin movement, work authorization, and
            life planning at the same time. This setup is meant to make the map
            easier to read before the details pile up and every next step starts
            feeling urgent at once.
          </p>
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-slate-950">
                Employment-based category
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(greenCardPaths) as GreenCardPathId[]).map((key) => {
                  const active = key === selectedPath;
                  const item = greenCardPaths[key];

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedPath(key)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        active
                          ? "border-transparent bg-[var(--accent-strong)] text-white shadow-[0_16px_28px_-20px_rgba(15,23,42,0.7)]"
                          : "border-[var(--line)] bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-slate-950">
              <span>Country of chargeability / visa bulletin column</span>
              <select
                value={selectedChargeability}
                onChange={(event) =>
                  setSelectedChargeability(event.target.value as ChargeabilityId)
                }
                className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm font-medium text-slate-700"
              >
                {chargeabilityOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <article className="theme-panel-strong rounded-[28px] border border-[var(--line)] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
              Official framing
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              {path.officialName}
            </h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Watch the visa bulletin row{" "}
              <span className="font-semibold text-white">
                {path.visaBulletinCategory}
              </span>{" "}
              under the column{" "}
              <span className="font-semibold text-white">
                {chargeability.bulletinColumn}
              </span>
              .
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              {path.setupSummary}
            </p>
          </article>
        </div>
      </section>

      <OverviewCardGrid
        title="Journey stage cards"
        description="A clearer overview of the major stages that usually shape timing, planning, and uncertainty in an employment-based green card case."
        items={path.overview}
        columns="md:grid-cols-2 xl:grid-cols-4"
        showIndex
      />

      <Timeline
        title="Employment-based timeline"
        description="A shorter step-by-step map designed to help users see the flow, hold onto the big picture, and understand what each stage is trying to do."
        items={path.timeline}
      />

      <section className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Relevant update feed
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
              A short feed keeps this page focused on orientation first and
              policy reading second.
            </p>
          </div>
          {relevantUpdates.map((update) => (
            <UpdateCard key={update.id} update={update} compact />
          ))}
        </div>

        <article className="theme-panel rounded-[32px] border border-[var(--line)] p-6 shadow-[0_20px_55px_-40px_rgba(15,23,42,0.35)] sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            What this page is trying to do
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Employment-based applicants are often trying to make life decisions
            while the process moves in stages they cannot fully control.
            Waypoint is trying to reduce that fog by making the structure
            clearer without pretending the process is emotionally easy.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-700">{path.note}</p>
          <ul className="mt-5 space-y-3 text-sm font-medium text-[var(--accent)]">
            <li>
              <a
                href="https://www.uscis.gov/working-in-the-united-states/permanent-workers"
                target="_blank"
                rel="noreferrer"
              >
                USCIS permanent workers overview
              </a>
            </li>
            <li>
              <a
                href="https://www.uscis.gov/visabulletininfo"
                target="_blank"
                rel="noreferrer"
              >
                USCIS visa bulletin filing-chart guidance
              </a>
            </li>
            <li>
              <a
                href="https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html"
                target="_blank"
                rel="noreferrer"
              >
                Department of State visa bulletin
              </a>
            </li>
          </ul>
        </article>
      </section>
    </div>
  );
}
