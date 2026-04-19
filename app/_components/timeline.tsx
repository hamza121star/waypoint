import type { TimelineItem } from "@/app/_lib/types";

export function Timeline({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: TimelineItem[];
}) {
  return (
    <section className="theme-panel relative overflow-hidden rounded-[32px] border border-white/75 px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(79,112,255,0.7),transparent)]" />
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">
          {description}
        </p>
      </div>

      <ol className="mt-8 space-y-4">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="theme-card grid gap-4 rounded-[24px] border border-white/90 p-5 shadow-[0_16px_36px_-34px_rgba(15,23,42,0.42)] sm:grid-cols-[auto_1fr]"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)] ring-1 ring-blue-100">
                {index + 1}
              </span>
              <div className="sm:hidden">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  {item.timeframe}
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-950">
                  {item.stage}
                </h3>
              </div>
            </div>

            <div>
              <div className="hidden items-center justify-between gap-6 sm:flex">
                <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                  {item.stage}
                </h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                  {item.timeframe}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.summary}</p>
              <p className="mt-3 text-sm font-medium text-slate-800">{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
