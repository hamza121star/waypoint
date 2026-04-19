"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

import { siteName } from "@/app/_lib/data";

const TERMS_VERSION = "waypoint-terms-v1";
const emptySubscribe = () => () => {};

function getAcceptedSnapshot() {
  return window.localStorage.getItem(TERMS_VERSION) === "accepted";
}

export function TermsGate() {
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
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          Terms of Use and Disclaimer
        </p>
        <h2
          id="terms-gate-title"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-950"
        >
          Please read this carefully before using {siteName}.
        </h2>
        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600">
          <p>
            {siteName} is an informational product designed to help people read
            immigration updates, understand timing signals, and stay oriented
            during a stressful process.
          </p>
          <p>
            It does not provide legal advice, does not create an attorney-client
            relationship, and should not be treated as a substitute for a
            licensed immigration attorney or accredited representative.
          </p>
          <p>
            Processing summaries, policy explanations, and journey guidance are
            simplified for readability and may not reflect the facts of an
            individual case.
          </p>
        </div>

        <div className="mt-6 rounded-[24px] border border-[var(--line)] bg-white/75 p-4 text-sm leading-7 text-slate-700">
          By continuing, you acknowledge that you are using the website for
          general guidance and agree to review the full{" "}
          <Link
            href="/about"
            className="font-semibold text-[var(--accent)] hover:text-blue-700"
          >
            Terms of Use and Disclaimer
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
          <span>I have read and agree to these terms.</span>
        </label>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-slate-500">
            You can review the full terms again anytime from the navigation and footer.
          </p>
          <button
            type="button"
            onClick={handleProceed}
            disabled={!checked}
            className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition enabled:hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 sm:w-auto"
          >
            Proceed to Waypoint
          </button>
        </div>
      </section>
    </div>
  );
}
