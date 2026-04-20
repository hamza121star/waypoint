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
        className="theme-panel mx-auto my-3 w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/75 p-4 shadow-[0_28px_80px_-40px_rgba(15,23,42,0.75)] sm:my-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-[32px] sm:p-8"
        style={{ maxHeight: "calc(100dvh - 1.5rem)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)] sm:text-sm sm:tracking-[0.18em]">
            {copy.termsGate.eyebrow}
          </p>
          <LanguageSelect compact />
        </div>
        <h2
          id="terms-gate-title"
          className="mt-3 max-w-xl text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
        >
          {copy.termsGate.title}
        </h2>
        <div className="mt-4 rounded-[24px] border border-slate-200/80 bg-white px-4 py-4 text-sm leading-7 text-slate-800 shadow-[0_18px_40px_-36px_rgba(15,23,42,0.35)] sm:px-5">
          <p>{copy.termsGate.intro}</p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <article className="theme-card rounded-[22px] border border-slate-200/80 p-4 text-sm leading-6 text-slate-800 shadow-[0_16px_34px_-32px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {copy.termsGate.doesTitle}
            </p>
            <p className="mt-2.5">{copy.termsGate.doesBody}</p>
          </article>
          <article className="theme-card rounded-[22px] border border-slate-200/80 p-4 text-sm leading-6 text-slate-800 shadow-[0_16px_34px_-32px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {copy.termsGate.doesNotTitle}
            </p>
            <p className="mt-2.5">{copy.termsGate.doesNotBody}</p>
          </article>
          <article className="theme-card rounded-[22px] border border-slate-200/80 p-4 text-sm leading-6 text-slate-800 shadow-[0_16px_34px_-32px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {copy.termsGate.simplifyTitle}
            </p>
            <p className="mt-2.5">{copy.termsGate.simplifyBody}</p>
          </article>
        </div>

        <div className="mt-5 rounded-[24px] border border-slate-200/80 bg-white px-4 py-4 text-sm leading-7 text-slate-800 shadow-[0_18px_40px_-36px_rgba(15,23,42,0.35)]">
          {copy.termsGate.byContinuing}{" "}
          <Link
            href="/about"
            className="font-semibold text-[var(--accent)] hover:text-blue-700"
          >
            {copy.termsGate.eyebrow}
          </Link>
          .
        </div>

        <label className="mt-5 flex items-start gap-3 rounded-[22px] border border-slate-200/80 bg-white px-4 py-4 text-sm font-medium text-slate-900 shadow-[0_18px_40px_-36px_rgba(15,23,42,0.35)]">
          <input
            type="checkbox"
            checked={checked}
            onChange={(event) => setChecked(event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[var(--line)] text-[var(--accent)] focus:ring-[var(--accent)]"
          />
          <span>{copy.termsGate.checkbox}</span>
        </label>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
