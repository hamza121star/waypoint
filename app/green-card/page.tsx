import type { Metadata } from "next";

import { GreenCardJourneyClient } from "@/app/_components/green-card-journey-client";
import { PageIntro } from "@/app/_components/page-intro";

export const metadata: Metadata = {
  title: "Green Card",
};

export default function GreenCardPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="greenCard"
        eyebrow="Green Card"
        title="Follow the employment-based green card journey with clearer stages, more accurate terms, and less noise."
        description="This page starts with the terms that matter most in practice: EB preference category, country of chargeability, visa bulletin row, and the stage of the journey that deserves your attention right now."
      />
      <GreenCardJourneyClient />
    </div>
  );
}
