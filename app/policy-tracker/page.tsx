import type { Metadata } from "next";

import { PageIntro } from "@/app/_components/page-intro";
import { PolicyTrackerClient } from "@/app/_components/policy-tracker-client";

export const metadata: Metadata = {
  title: "Policy Tracker",
};

export default function PolicyTrackerPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="policyTracker"
        eyebrow="Policy Tracker"
        title="Track official policy changes without decoding every notice yourself."
        description="This page is organized for quick reading: what changed, when it was published, who is affected, how urgent it looks, and where the official source lives."
      />
      <PolicyTrackerClient />
    </div>
  );
}
