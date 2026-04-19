"use client";

import Link from "next/link";

import { useLanguage } from "@/app/_components/language-provider";
import { WaypointMark } from "@/app/_components/waypoint-mark";
import { navLinks, siteName } from "@/app/_lib/data";

export function SiteFooter() {
  const { copy } = useLanguage();
  const navLabels: Record<string, string> = {
    "/": copy.nav.home,
    "/policy-tracker": copy.nav.policyTracker,
    "/processing-times": copy.nav.processingTimes,
    "/green-card": copy.nav.greenCard,
    "/citizenship": copy.nav.citizenship,
    "/work-student-visas": copy.nav.workStudent,
    "/about": copy.nav.about,
  };

  return (
    <footer className="mt-24 px-4 pb-8 sm:px-6 lg:px-8">
      <div className="theme-panel mx-auto grid max-w-7xl gap-10 rounded-[36px] border border-white/70 px-6 py-12 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)] sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <WaypointMark className="h-12 w-12" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                {siteName}
              </p>
            </div>
          </div>
          <div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              {copy.footer.headline}
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            {copy.footer.description}
          </p>
          <p className="text-sm font-medium text-slate-500">{copy.siteTagline}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-950">{copy.footer.explore}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-slate-950">
                    {navLabels[item.href] ?? item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-950">{copy.footer.sources}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href="https://www.uscis.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  USCIS
                </a>
              </li>
              <li>
                <a
                  href="https://travel.state.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  U.S. Department of State
                </a>
              </li>
              <li>
                <a
                  href="https://www.federalregister.gov/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-slate-950"
                >
                  Federal Register
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
