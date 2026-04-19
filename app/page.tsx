import type { Metadata } from "next";

import { Hero } from "@/app/_components/hero";
import { HomeGuideClient } from "@/app/_components/home-guide-client";

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <Hero />
      <div id="journey-guide" className="scroll-mt-28">
        <HomeGuideClient />
      </div>
    </div>
  );
}
