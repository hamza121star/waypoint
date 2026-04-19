import type { Metadata } from "next";

import { PageIntro } from "@/app/_components/page-intro";
import { methodologyCards, siteDisclaimer } from "@/app/_lib/data";

export const metadata: Metadata = {
  title: "Terms of Use / Methodology / Disclaimer",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        translationKey="about"
        eyebrow="Terms of Use / Methodology / Disclaimer"
        title="Use Waypoint as a guide to public immigration information, not as a source of legal advice."
        description="This page explains the terms users agree to when entering the site, along with the product's methodology, scope limits, and informational intent."
      />

      <section className="theme-panel rounded-[32px] border border-blue-200 px-6 py-7 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:px-8 sm:py-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Terms of Use and Disclaimer
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          {siteDisclaimer}
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-slate-600">
          <p>
            Waypoint is meant to help users understand public updates,
            terminology, and timing patterns in a calmer, more readable format.
          </p>
          <p>
            By using the website, you acknowledge that its content is
            informational in nature, may simplify or summarize complex agency
            materials, and should not be relied on as legal strategy,
            attorney-client advice, or a prediction of an individual case
            outcome.
          </p>
          <p>
            Users remain responsible for reviewing official source materials and
            seeking qualified legal help for case-specific questions,
            deadlines, or filing decisions.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="theme-card rounded-[32px] border border-[var(--line)] p-6 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Using the website
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
            <li>Use Waypoint to orient yourself to public immigration information and common process stages.</li>
            <li>Do not treat the website as legal representation, filing advice, or a substitute for a lawyer.</li>
            <li>Confirm decisions, deadlines, and case-specific strategy against official sources and qualified counsel.</li>
          </ul>
        </article>

        <article className="theme-card rounded-[32px] border border-[var(--line)] p-6 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Scope limits
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
            <li>Mock processing summaries and policy digests are created for readability and may not match every fact pattern.</li>
            <li>Official agencies can change guidance, page structure, and processing methodology without notice.</li>
            <li>Waypoint may evolve over time, including how it displays or summarizes sources, without changing the site&apos;s informational-only purpose.</li>
          </ul>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {methodologyCards.map((card) => (
          <article
            key={card.id}
            className="theme-card rounded-[28px] border border-[var(--line)] p-6 shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)]"
          >
            <h2 className="text-lg font-semibold tracking-tight text-slate-950">
              {card.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="theme-card rounded-[32px] border border-[var(--line)] p-6 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Source methodology
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Future versions of Waypoint can ingest public updates from USCIS,
            DOS, and Federal Register feeds, normalize them into a shared schema,
            and generate plain-English summaries after editorial review.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Placeholder areas in this demo indicate where source citations,
            automated checks, and update provenance will appear once real backend
            services are connected.
          </p>
        </article>

        <article className="theme-card rounded-[32px] border border-[var(--line)] p-6 shadow-[0_22px_70px_-44px_rgba(15,23,42,0.5)] sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Update cadence
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Policy trackers can be refreshed daily, while processing summaries may
            need a slower cadence depending on how often official pages change and
            how much interpretation is required to keep the wording responsible.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            This demo uses static mock data now, but components and data models
            are already organized so a future ingestion pipeline can slot in
            without redesigning the front end.
          </p>
        </article>
      </section>
    </div>
  );
}
