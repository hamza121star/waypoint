import Link from "next/link";

import type { AudienceShortcut } from "@/app/_lib/types";

export function AudienceCardGrid({
  items,
  title = "Audience shortcuts",
  description = "Jump directly into the path that matches your case or question.",
}: {
  items: AudienceShortcut[];
  title?: string;
  description?: string;
}) {
  return (
    <section className="rounded-[32px] border border-[var(--line)] bg-white px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-slate-600">{description}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group rounded-[24px] border border-[var(--line)] bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_20px_50px_-38px_rgba(37,99,235,0.5)]"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-slate-950">
                {item.title}
              </h3>
              <span className="rounded-full bg-slate-950 px-2.5 py-1 text-xs font-semibold text-white">
                Go
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.summary}</p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {item.stat}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
