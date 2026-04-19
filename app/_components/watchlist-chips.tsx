export function WatchlistChips({
  title,
  description,
  chips,
}: {
  title: string;
  description: string;
  chips: string[];
}) {
  return (
    <section className="rounded-[32px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h2>
        <p className="max-w-3xl text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
          >
            {chip}
          </span>
        ))}
      </div>
    </section>
  );
}
