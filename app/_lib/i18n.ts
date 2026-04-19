import type { AppLanguage, AudienceTag, StatusLabel, Urgency } from "@/app/_lib/types";

export const defaultLanguage: AppLanguage = "en";
export const languageStorageKey = "waypoint-language";

export const languageOptions = [
  { value: "en", label: "English", nativeLabel: "English", htmlLang: "en", dir: "ltr" },
  { value: "es", label: "Spanish", nativeLabel: "Español", htmlLang: "es", dir: "ltr" },
  {
    value: "zh-Hans",
    label: "Chinese (Mandarin)",
    nativeLabel: "中文（普通话）",
    htmlLang: "zh-Hans",
    dir: "ltr",
  },
  {
    value: "zh-Hant",
    label: "Chinese (Cantonese)",
    nativeLabel: "中文（廣東話）",
    htmlLang: "zh-Hant",
    dir: "ltr",
  },
  { value: "hi", label: "Hindi", nativeLabel: "हिन्दी", htmlLang: "hi", dir: "ltr" },
  { value: "ar", label: "Arabic", nativeLabel: "العربية", htmlLang: "ar", dir: "rtl" },
] as const;

export type PageIntroKey =
  | "policyTracker"
  | "processingTimes"
  | "greenCard"
  | "citizenship"
  | "workStudent"
  | "about";

interface IntroCopy {
  eyebrow: string;
  title: string;
  description: string;
}

interface TranslationDictionary {
  siteTagline: string;
  language: {
    label: string;
  };
  nav: {
    home: string;
    policyTracker: string;
    processingTimes: string;
    greenCard: string;
    citizenship: string;
    workStudent: string;
    about: string;
    termsButton: string;
  };
  theme: {
    buttonLabel: string;
    buttonText: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    steps: string[];
  };
  audiences: Record<AudienceTag, string>;
  journeyProfiles: Record<
    AudienceTag,
    {
      title: string;
      intro: string;
      focus: string;
      keySignal: string;
      trendLabel: string;
    }
  >;
  home: {
    startHere: string;
    choosePathTitle: string;
    choosePathDescription: string;
    selectedJourney: string;
    selectedJourneySupport: string;
    whatToWatch: string;
    processingFocus: string;
    nextBestStep: string;
    nextBestStepDescription: string;
    openThisJourney: string;
    relevantNow: string;
    relevantNowDescription: string;
    timingSnapshot: string;
    timingSnapshotDescription: string;
    typicalFormToWatch: string;
    lastUpdatedPrefix: string;
    snapshotNote: string;
    noTimingTitle: string;
    noTimingDescription: string;
    viewPolicyTracker: string;
  };
  common: {
    seeAllUpdates: string;
    fullDashboard: string;
    localizationNote: string;
    published: string;
    effective: string;
    impactedAudience: string;
    whatThisMeans: string;
    viewOfficialSource: string;
    prioritySuffix: string;
    featuredNote: string;
    comparisonTable: string;
    comparisonTableDescription: string;
    office: string;
    trend: string;
    current: string;
    category: string;
    form: string;
    lastUpdated: string;
    trendVsPrior: string;
    allAudiences: string;
    allSources: string;
    anyUrgency: string;
    anyLabel: string;
    allForms: string;
    allCategories: string;
    allOffices: string;
    steady: string;
    monthAbbrev: string;
  };
  urgencyLabels: Record<Urgency, string>;
  statusLabels: Record<StatusLabel, string>;
  termsGate: {
    eyebrow: string;
    title: string;
    intro: string;
    doesTitle: string;
    doesBody: string;
    doesNotTitle: string;
    doesNotBody: string;
    simplifyTitle: string;
    simplifyBody: string;
    byContinuing: string;
    checkbox: string;
    reviewAnytime: string;
    proceed: string;
  };
  footer: {
    headline: string;
    description: string;
    explore: string;
    sources: string;
  };
  pageIntro: Record<PageIntroKey, IntroCopy>;
  about: {
    disclaimerEyebrow: string;
    disclaimerHeading: string;
    body1: string;
    body2: string;
    body3: string;
    usingTitle: string;
    usingItems: string[];
    scopeTitle: string;
    scopeItems: string[];
    cards: Array<{ title: string; body: string }>;
    sourceMethodologyTitle: string;
    sourceMethodologyBody1: string;
    sourceMethodologyBody2: string;
    cadenceTitle: string;
    cadenceBody1: string;
    cadenceBody2: string;
  };
  greenCard: {
    journeySetup: string;
    title: string;
    description: string;
    categoryLabel: string;
    chargeabilityLabel: string;
    officialFraming: string;
    watchRowPrefix: string;
    journeyStageCardsTitle: string;
    journeyStageCardsDescription: string;
    timelineTitle: string;
    timelineDescription: string;
    relevantFeedTitle: string;
    relevantFeedDescription: string;
    pageIntentTitle: string;
    pageIntentBody1: string;
    officialSourcesLabel: string;
    precisionNote: string;
  };
  policyTracker: {
    filterTitle: string;
    filterDescription: string;
    audienceLabel: string;
    sourceLabel: string;
    urgencyLabel: string;
    statusLabel: string;
    noResults: string;
  };
  processing: {
    filterTitle: string;
    filterDescription: string;
    formLabel: string;
    categoryLabel: string;
    officeLabel: string;
    featuredEstimate: string;
    fastest: string;
    slowest: string;
    currentTimingContext: string;
    currentTimingContextDescription: string;
    readCarefully: string;
    readCarefullyBody: string;
    lastUpdatedInView: string;
  };
}

const english: TranslationDictionary = {
  siteTagline: "A steadier way to stay oriented through the immigration journey.",
  language: {
    label: "Language",
  },
  nav: {
    home: "Home",
    policyTracker: "Policy Tracker",
    processingTimes: "Processing Times",
    greenCard: "Green Card",
    citizenship: "Citizenship",
    workStudent: "Work & Student Visas",
    about: "Terms & About",
    termsButton: "Terms & Disclaimer",
  },
  theme: {
    buttonLabel: "Toggle day or night mode",
    buttonText: "Day / Night",
  },
  hero: {
    badge: "Public immigration guidance",
    title:
      "Understand what changed, whether it affects you, and what to watch next.",
    description:
      "Waypoint brings policy signal, timing context, and next-step clarity into one calmer experience for people carrying deadlines, uncertainty, family decisions, and the stress of trying not to miss something important.",
    primaryCta: "Start with my category",
    secondaryCta: "View processing times",
    steps: [
      "Choose the path that matches your case.",
      "See the updates and timing signals most likely to matter.",
      "Go deeper only when you actually need detail.",
    ],
  },
  audiences: {
    Workers: "Workers",
    "Green Card": "Green Card",
    Citizenship: "Citizenship",
    "F-1 / OPT": "F-1 / OPT",
    "Visa Stamping": "Visa Stamping",
  },
  journeyProfiles: {
    Workers: {
      title: "Worker visa and sponsorship path",
      intro:
        "Focus on H-1B, job changes, employer evidence, visa stamping, and sponsorship signals without piecing the story together alone.",
      focus:
        "Best for people tracking H-1B status, change-of-employer filings, or employer-backed permanent residence.",
      keySignal:
        "Watch employer evidence expectations and consular appointment rules together so surprises are easier to spot early.",
      trendLabel: "I-129 and green card dependencies",
    },
    "Green Card": {
      title: "Employment-based green card path",
      intro:
        "See PERM, I-140, I-485, EAD/AP, and visa bulletin movement as one connected process instead of isolated forms.",
      focus:
        "Best for applicants who want a simpler view of where they are and what deserves attention next.",
      keySignal:
        "Track interview-waiver guidance, EAD/AP timing, and filing readiness in one calmer view.",
      trendLabel: "I-485, I-140, EAD, AP",
    },
    Citizenship: {
      title: "Naturalization path",
      intro:
        "Follow the N-400 journey from filing through interview, civics testing, and oath ceremony with field-office context.",
      focus:
        "Best for people preparing for naturalization and trying to understand local office timing differences.",
      keySignal:
        "Field-office interview and oath scheduling are often the biggest timing variables to watch.",
      trendLabel: "N-400 field-office movement",
    },
    "F-1 / OPT": {
      title: "Student and training path",
      intro:
        "Track F-1 status maintenance, OPT, STEM OPT, employer reporting, and travel-related changes without digging through scattered notices.",
      focus:
        "Best for students who want a cleaner view of practical training deadlines and compliance signals.",
      keySignal:
        "Keep training-plan, reporting, and work authorization timing aligned with employment start dates.",
      trendLabel: "OPT and STEM OPT timing",
    },
    "Visa Stamping": {
      title: "Visa stamping and consular path",
      intro:
        "Focus on DOS updates, interview prep, rescheduling rules, and travel-facing policy changes that affect consular applicants.",
      focus:
        "Best for applicants planning overseas visa appointments or monitoring post-level operational changes.",
      keySignal:
        "Consular appointment rules can shift faster than the visa rules themselves, so this path stays alert to operational changes.",
      trendLabel: "DOS alerts and interview readiness",
    },
  },
  home: {
    startHere: "Start here",
    choosePathTitle: "Choose the path you want to follow.",
    choosePathDescription:
      "Pick the immigration track that best matches your situation, then Waypoint surfaces the policy changes and timing signals most likely to matter instead of making you scan everything at once.",
    selectedJourney: "Selected journey",
    selectedJourneySupport:
      "If you have been refreshing several official pages and still feeling unsure what really matters, this view is meant to lower that effort and give you a steadier starting point.",
    whatToWatch: "What to watch",
    processingFocus: "Processing focus",
    nextBestStep: "Best next step",
    nextBestStepDescription:
      "Open the deeper page for this journey when you want the full structure, official framing, and a more detailed view of what to watch.",
    openThisJourney: "Open this journey",
    relevantNow: "Relevant now",
    relevantNowDescription:
      "A short list of updates most likely to matter for the path you picked.",
    timingSnapshot: "Timing snapshot",
    timingSnapshotDescription:
      "A compact read of current wait-time summaries with labels that explain why each number matters.",
    typicalFormToWatch: "Typical form to watch",
    lastUpdatedPrefix: "Last updated",
    snapshotNote:
      "Official times vary by case facts, staffing, transfers, and agency methodology. Waypoint summarizes them for readability so you can stay oriented without second-guessing every page.",
    noTimingTitle: "Timing snapshot",
    noTimingDescription:
      "Not every journey has a clean public processing-time dataset. For visa stamping, Waypoint focuses more on DOS alerts and interview readiness guidance.",
    viewPolicyTracker: "View policy tracker instead",
  },
  common: {
    seeAllUpdates: "See all updates",
    fullDashboard: "Full dashboard",
    localizationNote:
      "Official form names and some source summaries remain in English where agency wording matters most.",
    published: "Published",
    effective: "Effective",
    impactedAudience: "Impacted audience",
    whatThisMeans: "What this means",
    viewOfficialSource: "View official source",
    prioritySuffix: "priority",
    featuredNote: "Featured note",
    comparisonTable: "Comparison table",
    comparisonTableDescription:
      "Responsive view of mocked estimates summarized from official reporting pages for readability.",
    office: "Office",
    trend: "Trend",
    current: "Current",
    category: "Category",
    form: "Form",
    lastUpdated: "Last updated",
    trendVsPrior: "Trend vs prior period",
    allAudiences: "All audiences",
    allSources: "All sources",
    anyUrgency: "Any urgency",
    anyLabel: "Any label",
    allForms: "All forms",
    allCategories: "All categories",
    allOffices: "All offices",
    steady: "Steady",
    monthAbbrev: "mo",
  },
  urgencyLabels: {
    High: "High",
    Medium: "Medium",
    Low: "Low",
  },
  statusLabels: {
    Proposed: "Proposed",
    Final: "Final",
    Effective: "Effective",
    Alert: "Alert",
    Guidance: "Guidance",
  },
  termsGate: {
    eyebrow: "Terms of Use and Disclaimer",
    title: "Please read this carefully before using Waypoint.",
    intro:
      "Waypoint is built to help people read immigration updates, understand timing signals, and stay oriented during a stressful process.",
    doesTitle: "What Waypoint does",
    doesBody:
      "Summarizes public policy updates, process stages, and timing context in a calmer and more readable format.",
    doesNotTitle: "What Waypoint does not do",
    doesNotBody:
      "It does not provide legal advice, create an attorney-client relationship, or replace a licensed immigration attorney or accredited representative.",
    simplifyTitle: "Why this matters",
    simplifyBody:
      "The site simplifies dense public materials for guidance, so you should still confirm case-specific decisions against official sources and qualified counsel.",
    byContinuing:
      "By continuing, you acknowledge that you are using the website for general guidance and agree to review the full Terms of Use and Disclaimer.",
    checkbox: "I have read and agree to these terms.",
    reviewAnytime:
      "You can review the full terms again anytime from the navigation and footer.",
    proceed: "Proceed to Waypoint",
  },
  footer: {
    headline: "A clearer, steadier way to navigate the visa journey.",
    description:
      "Waypoint organizes public immigration information into readable signals, timing snapshots, and route-aware guidance, but it should never be mistaken for individualized case strategy or legal advice.",
    explore: "Explore",
    sources: "Sources",
  },
  pageIntro: {
    policyTracker: {
      eyebrow: "Policy Tracker",
      title: "Track official policy changes without decoding every notice yourself.",
      description:
        "This page is organized for quick reading: what changed, when it was published, who is affected, how urgent it looks, and where the official source lives.",
    },
    processingTimes: {
      eyebrow: "Processing Times Dashboard",
      title: "Compare readable processing summaries across forms, categories, and offices.",
      description:
        "Waypoint presents official timing signals in a cleaner format so users can understand wait-time context quickly while still recognizing that every case moves on its own facts.",
    },
    greenCard: {
      eyebrow: "Green Card",
      title:
        "Follow the employment-based green card journey with clearer stages, more accurate terms, and less noise.",
      description:
        "This page starts with the terms that matter most in practice: EB preference category, country of chargeability, visa bulletin row, and the stage that deserves your attention right now.",
    },
    citizenship: {
      eyebrow: "Citizenship",
      title:
        "Follow the N-400 journey with a simpler view of the steps applicants actually experience.",
      description:
        "This page turns naturalization into a clear sequence: filing, biometrics, interview, civics testing, oath, and local office timing patterns.",
    },
    workStudent: {
      eyebrow: "Work & Student Visas",
      title:
        "Keep work visas, F-1 status, OPT, STEM OPT, and stamping updates in one place.",
      description:
        "Workers and students often need both USCIS filing context and DOS interview context. This page splits those tracks while still showing where they intersect.",
    },
    about: {
      eyebrow: "Terms of Use / Methodology / Disclaimer",
      title:
        "Use Waypoint as a guide to public immigration information, not as a source of legal advice.",
      description:
        "This page explains the terms users agree to when entering the site, along with the product's methodology, scope limits, and informational intent.",
    },
  },
  about: {
    disclaimerEyebrow: "Terms of Use and Disclaimer",
    disclaimerHeading:
      "This website is for informational purposes only and is not legal advice.",
    body1:
      "Waypoint is meant to help users understand public updates, terminology, and timing patterns in a calmer, more readable format.",
    body2:
      "By using the website, you acknowledge that its content is informational in nature, may simplify or summarize complex agency materials, and should not be relied on as legal strategy or a prediction of an individual case outcome.",
    body3:
      "Users remain responsible for reviewing official source materials and seeking qualified legal help for case-specific questions, deadlines, or filing decisions.",
    usingTitle: "Using the website",
    usingItems: [
      "Use Waypoint to orient yourself to public immigration information and common process stages.",
      "Do not treat the website as legal representation, filing advice, or a substitute for a lawyer.",
      "Confirm decisions, deadlines, and case-specific strategy against official sources and qualified counsel.",
    ],
    scopeTitle: "Scope limits",
    scopeItems: [
      "Mock processing summaries and policy digests are created for readability and may not match every fact pattern.",
      "Official agencies can change guidance, page structure, and processing methodology without notice.",
      "Waypoint may evolve over time without changing the site's informational-only purpose.",
    ],
    cards: [
      {
        title: "Source coverage",
        body: "Waypoint is designed to summarize official USCIS, DOS, and Federal Register publications in a cleaner, more readable format.",
      },
      {
        title: "Update cadence",
        body: "Policy summaries and processing snapshots are mocked here, but the app is structured so automated ingestion can refresh content on a schedule later.",
      },
      {
        title: "Scope limits",
        body: "This product helps people understand patterns and terminology. It does not replace legal analysis for an individual case.",
      },
    ],
    sourceMethodologyTitle: "Source methodology",
    sourceMethodologyBody1:
      "Future versions of Waypoint can ingest public updates from USCIS, DOS, and Federal Register feeds, normalize them into a shared schema, and generate plain-English summaries after editorial review.",
    sourceMethodologyBody2:
      "Placeholder areas in this demo indicate where source citations, automated checks, and update provenance will appear once real backend services are connected.",
    cadenceTitle: "Update cadence",
    cadenceBody1:
      "Policy trackers can be refreshed daily, while processing summaries may need a slower cadence depending on how often official pages change and how much interpretation is required to keep the wording responsible.",
    cadenceBody2:
      "This demo uses static mock data now, but components and data models are already organized so a future ingestion pipeline can slot in without redesigning the front end.",
  },
  greenCard: {
    journeySetup: "Journey setup",
    title: "Set your category first, then read the journey in order.",
    description:
      "Employment-based cases can feel overwhelming because people are often tracking petitions, visa bulletin movement, work authorization, and life planning at the same time.",
    categoryLabel: "Employment-based category",
    chargeabilityLabel: "Country of chargeability / visa bulletin column",
    officialFraming: "Official framing",
    watchRowPrefix: "Watch the visa bulletin row",
    journeyStageCardsTitle: "Journey stage cards",
    journeyStageCardsDescription:
      "A clearer overview of the major stages that usually shape timing, planning, and uncertainty in an employment-based green card case.",
    timelineTitle: "Employment-based timeline",
    timelineDescription:
      "A shorter step-by-step map designed to help users see the flow, hold onto the big picture, and understand what each stage is trying to do.",
    relevantFeedTitle: "Relevant update feed",
    relevantFeedDescription:
      "A short feed keeps this page focused on orientation first and policy reading second.",
    pageIntentTitle: "What this page is trying to do",
    pageIntentBody1:
      "Employment-based applicants are often trying to make life decisions while the process moves in stages they cannot fully control. Waypoint is trying to reduce that fog by making the structure clearer without pretending the process is emotionally easy.",
    officialSourcesLabel: "Official sources",
    precisionNote:
      "Official preference names, form names, and many journey details stay in English here so the legal terminology stays precise.",
  },
  policyTracker: {
    filterTitle: "Filter policy updates",
    filterDescription:
      "Browse by audience, source, urgency, or status label to quickly narrow down which changes are likely to matter.",
    audienceLabel: "Audience",
    sourceLabel: "Source",
    urgencyLabel: "Urgency",
    statusLabel: "Status label",
    noResults:
      "No mocked updates match that combination yet. A future ingestion pipeline can expand the tracker with more granular filtering and official-source coverage.",
  },
  processing: {
    filterTitle: "Filter processing summaries",
    filterDescription:
      "These mock summaries are designed for readability. Official processing times vary by case facts, staffing, transfers, and changing agency methods.",
    formLabel: "Form",
    categoryLabel: "Category",
    officeLabel: "Service center / field office",
    featuredEstimate: "Featured estimate",
    fastest: "Fastest in current view",
    slowest: "Slowest in current view",
    currentTimingContext: "Current timing context",
    currentTimingContextDescription:
      "Instead of a trend visual without enough case detail, this section keeps the focus on the forms and offices people are most likely to compare in the current filtered view.",
    readCarefully: "Read this carefully",
    readCarefullyBody:
      "USCIS and related agencies present averages in different ways, and an individual case can move faster or slower than the public summary. Waypoint is organizing the information for readability, not predicting a case outcome.",
    lastUpdatedInView: "Last updated in current view",
  },
};

export const translations: Record<AppLanguage, TranslationDictionary> = {
  en: english,
  es: english,
  "zh-Hans": english,
  "zh-Hant": english,
  hi: english,
  ar: english,
};

const localeByLanguage: Record<AppLanguage, string> = {
  en: "en-US",
  es: "es-ES",
  "zh-Hans": "zh-CN",
  "zh-Hant": "zh-HK",
  hi: "hi-IN",
  ar: "ar-SA",
};

export function getTranslations(language: AppLanguage) {
  return translations[language] ?? translations[defaultLanguage];
}

export function getLocaleForLanguage(language: AppLanguage) {
  return localeByLanguage[language] ?? localeByLanguage[defaultLanguage];
}

export function getLanguageMetadata(language: AppLanguage) {
  return (
    languageOptions.find((option) => option.value === language) ??
    languageOptions.find((option) => option.value === defaultLanguage)!
  );
}

export function isSupportedLanguage(value: string | undefined): value is AppLanguage {
  return languageOptions.some((option) => option.value === value);
}
