import { siteDisclaimer } from "@/app/_lib/data";

export function DisclaimerBanner({ prominent = false }: { prominent?: boolean }) {
  return (
    <aside
      aria-label="Disclaimer"
      className={`rounded-[24px] border px-5 py-4 shadow-[0_18px_50px_-36px_rgba(15,23,42,0.5)] ${
        prominent
          ? "theme-panel border-blue-200"
          : "theme-card-soft border-[var(--line)]"
      }`}
    >
      <p className="text-sm font-semibold text-slate-900">Important note</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{siteDisclaimer}</p>
    </aside>
  );
}
