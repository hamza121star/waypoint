import type { Metadata } from "next";

import { PageIntro } from "@/app/_components/page-intro";
import { ProcessingDashboardClient } from "@/app/_components/processing-dashboard-client";

export const metadata: Metadata = {
  title: "Processing Times Dashboard",
};

export default function ProcessingTimesPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="processingTimes"
        eyebrow="Processing Times Dashboard"
        title="Compare readable processing summaries across forms, categories, and offices."
        description="Waypoint presents official timing signals in a cleaner format so users can understand trends quickly, while still acknowledging that every case moves on its own facts."
      />
      <ProcessingDashboardClient />
    </div>
  );
}
