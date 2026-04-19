import type { OverviewCardItem } from "@/app/_lib/types";

export function OverviewCardGrid({
  title,
  description,
  items,
  columns = "md:grid-cols-2 xl:grid-cols-5",
  showIndex = false,
}: {
  title: string;
  description: string;
  items: OverviewCardItem[];
  columns?: string;
  showIndex?: boolean;
}) {
  return (
    <section className="theme-panel relative overflow-hidden rounded-[32px] border border-white/75 px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(79,112,255,0.7),transparent)]" />
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h2>
        <p className="max-w-3xl text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <div className={`mt-6 grid gap-4 ${columns}`}>
        {items.map((item, index) => (
          <article
            key={item.id}
            className="theme-card h-full rounded-[24px] border border-white/90 p-5 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.42)]"
          >
            <div className="flex items-center gap-3">
              {showIndex ? (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)] ring-1 ring-blue-100">
                  {index + 1}
                </span>
              ) : null}
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                {item.label}
              </p>
            </div>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-950">
              {item.title}
            </h3>
            <p className="mt-2 text-base font-semibold text-slate-900">{item.stat}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
