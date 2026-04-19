import type { ProcessingRecord, Urgency } from "@/app/_lib/types";

export function formatDisplayDate(date: string, locale = "en-US") {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function getUrgencyClasses(urgency: Urgency) {
  switch (urgency) {
    case "High":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "Medium":
      return "bg-amber-50 text-amber-700 ring-amber-200";
    default:
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
  }
}

export function getStatusClasses(statusLabel: string) {
  switch (statusLabel) {
    case "Effective":
      return "bg-blue-600 text-white";
    case "Final":
      return "bg-slate-900 text-white";
    case "Alert":
      return "bg-rose-600 text-white";
    case "Guidance":
      return "bg-sky-100 text-sky-800";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export function getTrendLabel(
  record: ProcessingRecord,
  labels?: {
    steady: string;
    monthAbbrev: string;
  },
) {
  const delta = Math.abs(record.currentEstimateMonths - record.priorEstimateMonths);
  if (delta < 0.05) {
    return labels?.steady ?? "Steady";
  }

  const formattedDelta = `${delta.toFixed(1)} ${labels?.monthAbbrev ?? "mo"}`;
  if (record.currentEstimateMonths > record.priorEstimateMonths) {
    return `+${formattedDelta}`;
  }

  return `-${formattedDelta}`;
}

export function getTrendTone(record: ProcessingRecord) {
  if (record.currentEstimateMonths > record.priorEstimateMonths) {
    return "text-rose-700";
  }

  if (record.currentEstimateMonths < record.priorEstimateMonths) {
    return "text-emerald-700";
  }

  return "text-slate-600";
}
