export type AudienceTag =
  | "Workers"
  | "Green Card"
  | "Citizenship"
  | "F-1 / OPT"
  | "Visa Stamping";

export type AppLanguage =
  | "en"
  | "es"
  | "zh-Hans"
  | "zh-Hant"
  | "hi"
  | "ar";

export type SourceAgency = "USCIS" | "DOS" | "Federal Register";
export type Urgency = "High" | "Medium" | "Low";
export type StatusLabel = "Proposed" | "Final" | "Effective" | "Alert" | "Guidance";

export interface NavLink {
  href: string;
  label: string;
}

export interface AudienceShortcut {
  id: string;
  title: string;
  href: string;
  summary: string;
  stat: string;
}

export interface PolicyUpdate {
  id: string;
  title: string;
  sourceAgency: SourceAgency;
  sourceUrl: string;
  publishedDate: string;
  effectiveDate: string;
  updateType: string;
  audienceTags: AudienceTag[];
  urgency: Urgency;
  summary: string;
  actionNeeded: string;
  statusLabel: StatusLabel;
}

export interface ProcessingRecord {
  id: string;
  form: string;
  category: string;
  office: string;
  currentEstimateMonths: number;
  priorEstimateMonths: number;
  currentEstimateLabel: string;
  priorEstimateLabel: string;
  lastUpdated: string;
  note: string;
  audienceTag: AudienceTag;
  series: number[];
  labels: string[];
}

export interface OverviewCardItem {
  id: string;
  title: string;
  label: string;
  stat: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  stage: string;
  timeframe: string;
  summary: string;
  note: string;
}

export interface JourneyProfile {
  id: string;
  audience: AudienceTag;
  title: string;
  href: string;
  intro: string;
  focus: string;
  keySignal: string;
  trendLabel: string;
}
