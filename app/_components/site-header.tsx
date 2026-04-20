"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LanguageSelect } from "@/app/_components/language-select";
import { useLanguage } from "@/app/_components/language-provider";
import { ThemeToggle } from "@/app/_components/theme-toggle";
import { WaypointMark } from "@/app/_components/waypoint-mark";
import { navLinks, siteName } from "@/app/_lib/data";

export function SiteHeader() {
  const pathname = usePathname();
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
    <header className="sticky top-0 z-50 px-4 pt-2 sm:px-6 lg:px-8">
      <div className="theme-glass mx-auto max-w-7xl rounded-[32px] border border-white/70 shadow-[0_18px_60px_-38px_rgba(15,23,42,0.45)] backdrop-blur-2xl">
        <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <Link href="/" className="group flex min-w-0 flex-1 items-center gap-3 rounded-full">
            <span className="transition-transform duration-200 group-hover:scale-[1.03]">
              <WaypointMark className="h-10 w-10 sm:h-11 sm:w-11" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold tracking-[0.01em] text-slate-950 sm:text-base">
                {siteName}
              </span>
              <span className="hidden max-w-md text-sm text-slate-500 sm:block">
                {copy.siteTagline}
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              href="/about"
              className="hidden rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-950 lg:inline-flex"
            >
              {copy.nav.termsButton}
            </Link>
            <LanguageSelect compact />
            <ThemeToggle />
          </div>
        </div>

        <nav aria-label="Primary" className="overflow-x-auto px-4 pb-2.5 sm:px-6">
          <ul className="flex min-w-max gap-2">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === item.href
                  : pathname?.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-flex rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:px-4 sm:py-2 sm:text-sm ${
                      isActive
                        ? "border-transparent bg-[var(--accent-strong)] text-white shadow-[0_14px_28px_-20px_rgba(17,24,39,0.7)]"
                        : "border-[var(--line)] bg-white/82 text-slate-700 hover:border-slate-300 hover:text-slate-950"
                    }`}
                  >
                    {navLabels[item.href] ?? item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
