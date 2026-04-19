"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

import { LanguageSelect } from "@/app/_components/language-select";
import { useLanguage } from "@/app/_components/language-provider";

const TERMS_VERSION = "waypoint-terms-v1";
const emptySubscribe = () => () => {};

function getAcceptedSnapshot() {
  return window.localStorage.getItem(TERMS_VERSION) === "accepted";
}

export function TermsGate() {
  const { copy } = useLanguage();
  const [checked, setChecked] = useState(false);
  const [acceptedNow, setAcceptedNow] = useState(false);
  const acceptedFromStore = useSyncExternalStore(
    emptySubscribe,
    getAcceptedSnapshot,
    () => true,
  );
  const accepted = acceptedNow || acceptedFromStore;

  useEffect(() => {
    if (accepted) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [accepted]);

  function handleProceed() {
    if (!checked) {
      return;
    }

    window.localStorage.setItem(TERMS_VERSION, "accepted");
    setAcceptedNow(true);
  }

  if (accepted) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/65 p-3 backdrop-blur-sm sm:flex sm:items-center sm:justify-center sm:p-6">
      <section
        aria-labelledby="terms-gate-title"
        aria-modal="true"
        role="dialog"
        className="theme-panel mx-auto my-3 w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/75 p-5 shadow-[0_28px_80px_-40px_rgba(15,23,42,0.75)] sm:my-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-[32px] sm:p-8"
        style={{ maxHeight: "calc(100dvh - 1.5rem)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {copy.termsGate.eyebrow}
          </p>
          <LanguageSelect />
        </div>
        <h2
          id="terms-gate-title"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-950"
        >
          {copy.termsGate.title}
        </h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>{copy.termsGate.intro}</p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <article className="rounded-[22px] border border-[var(--line)] bg-white/75 p-4 text-sm leading-7 text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {copy.termsGate.doesTitle}
            </p>
            <p className="mt-2">{copy.termsGate.doesBody}</p>
          </article>
          <article className="rounded-[22px] border border-[var(--line)] bg-white/75 p-4 text-sm leading-7 text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {copy.termsGate.doesNotTitle}
            </p>
            <p className="mt-2">{copy.termsGate.doesNotBody}</p>
          </article>
          <article className="rounded-[22px] border border-[var(--line)] bg-white/75 p-4 text-sm leading-7 text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              {copy.termsGate.simplifyTitle}
            </p>
            <p className="mt-2">{copy.termsGate.simplifyBody}</p>
          </article>
        </div>

        <div className="mt-6 rounded-[24px] border border-[var(--line)] bg-white/75 p-4 text-sm leading-7 text-slate-700">
          {copy.termsGate.byContinuing}{" "}
          <Link
            href="/about"
            className="font-semibold text-[var(--accent)] hover:text-blue-700"
          >
            {copy.termsGate.eyebrow}
          </Link>
          .
        </div>

        <label className="mt-6 flex items-start gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4 text-sm font-medium text-slate-800">
          <input
            type="checkbox"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[var(--line)] text-[var(--accent)] focus:ring-[var(--accent)]"
          />
          <span>{copy.termsGate.checkbox}</span>
        </label>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-slate-500">
            {copy.termsGate.reviewAnytime}
          </p>
          <button
            type="button"
            onClick={handleProceed}
            disabled={!checked}
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition enabled:hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 sm:w-auto"
          >
            {copy.termsGate.proceed}
          </button>
        </div>
      </section>
    </div>
  );
}
