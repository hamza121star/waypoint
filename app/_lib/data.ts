import type {
  AudienceShortcut,
  JourneyProfile,
  NavLink,
  OverviewCardItem,
  PolicyUpdate,
  ProcessingRecord,
  TimelineItem,
} from "@/app/_lib/types";

export const siteDisclaimer =
  "This website is for informational purposes only and is not legal advice.";
export const siteName = "Waypoint";
export const siteTagline =
  "A steadier way to stay oriented through the immigration journey.";
export const siteDescription =
  "Waypoint helps people understand immigration policy changes, timing signals, and next-step decisions with clarity, empathy, and without pretending to be legal advice.";

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/policy-tracker", label: "Policy Tracker" },
  { href: "/processing-times", label: "Processing Times" },
  { href: "/green-card", label: "Green Card" },
  { href: "/citizenship", label: "Citizenship" },
  { href: "/work-student-visas", label: "Work & Student Visas" },
  { href: "/about", label: "Terms & About" },
];

export const audienceShortcuts: AudienceShortcut[] = [
  {
    id: "workers",
    title: "Workers",
    href: "/work-student-visas",
    summary: "Track H-1B, PERM, I-140, and EAD-related updates in plain English.",
    stat: "24 worker-relevant updates tracked",
  },
  {
    id: "green-card",
    title: "Green Cards",
    href: "/green-card",
    summary: "See how the employment-based green card path fits together from PERM to approval.",
    stat: "5 major stages mapped",
  },
  {
    id: "citizenship",
    title: "Citizenship",
    href: "/citizenship",
    summary: "Understand the N-400 journey, office trends, and common decision points.",
    stat: "Field-office trends included",
  },
  {
    id: "students",
    title: "Students",
    href: "/work-student-visas",
    summary: "Monitor OPT, STEM OPT, and F-1 compliance updates without digging through notices.",
    stat: "12 student alerts in watchlist",
  },
  {
    id: "visa-stamping",
    title: "Visa Stamping",
    href: "/policy-tracker",
    summary: "Follow DOS and consular-related changes that can affect interview preparation and timing.",
    stat: "DOS alerts summarized weekly",
  },
];

export const journeyProfiles: JourneyProfile[] = [
  {
    id: "workers",
    audience: "Workers",
    title: "Worker visa and sponsorship path",
    href: "/work-student-visas",
    intro:
      "Focus on H-1B, job changes, employer evidence, visa stamping, and employment-based sponsorship signals without having to piece the story together alone.",
    focus: "Best for people tracking H-1B status, change-of-employer filings, or employer-backed permanent residence while trying to keep risk and stress manageable.",
    keySignal: "Watch employer evidence expectations and consular appointment rules together so surprises are easier to spot early.",
    trendLabel: "I-129 and green card dependencies",
  },
  {
    id: "green-card",
    audience: "Green Card",
    title: "Employment-based green card path",
    href: "/green-card",
    intro:
      "See PERM, I-140, I-485, EAD/AP, and visa bulletin movement as one connected process instead of isolated forms and disconnected updates.",
    focus: "Best for applicants who want a simpler view of where they are, what controls the pace, and what is worth paying attention to next.",
    keySignal: "Track interview-waiver guidance, EAD/AP timing, and filing readiness in one calmer view.",
    trendLabel: "I-485, I-140, EAD, AP",
  },
  {
    id: "citizenship",
    audience: "Citizenship",
    title: "Naturalization path",
    href: "/citizenship",
    intro:
      "Follow the N-400 journey from filing through interview, civics testing, and oath ceremony with field-office context that is easier to absorb.",
    focus: "Best for people preparing for naturalization and trying to understand local office timing differences without reading through dense government pages.",
    keySignal: "Field-office interview and oath scheduling are often the biggest timing variables to watch.",
    trendLabel: "N-400 field-office movement",
  },
  {
    id: "students",
    audience: "F-1 / OPT",
    title: "Student and training path",
    href: "/work-student-visas",
    intro:
      "Track F-1 status maintenance, OPT, STEM OPT, employer reporting, and travel-related changes without digging through scattered notices during an already stressful time.",
    focus: "Best for students who want a cleaner view of practical training deadlines and compliance signals while juggling school and work planning.",
    keySignal: "Keep training-plan, reporting, and work authorization timing aligned with employment start dates.",
    trendLabel: "OPT and STEM OPT timing",
  },
  {
    id: "stamping",
    audience: "Visa Stamping",
    title: "Visa stamping and consular path",
    href: "/policy-tracker",
    intro:
      "Focus on DOS updates, interview prep, rescheduling rules, and travel-facing policy changes that affect consular applicants when timing feels fragile.",
    focus: "Best for applicants planning overseas visa appointments or monitoring post-level operational changes that can alter travel plans quickly.",
    keySignal: "Consular appointment rules can shift faster than the visa rules themselves, so this path stays alert to operational changes.",
    trendLabel: "DOS alerts and interview readiness",
  },
];

// Future backend integration:
// Replace these mock arrays with repository functions that pull from official-source
// ingestion pipelines, normalized API responses, or a content database.
export const policyUpdates: PolicyUpdate[] = [
  {
    id: "i485-waiver-guidance",
    title: "USCIS refreshes interview-waiver guidance for some employment-based I-485 cases",
    sourceAgency: "USCIS",
    sourceUrl: "https://www.uscis.gov/green-card/green-card-processes-and-procedures/adjustment-of-status",
    publishedDate: "2026-04-11",
    effectiveDate: "2026-04-11",
    updateType: "Adjudication guidance",
    audienceTags: ["Green Card", "Workers"],
    urgency: "Medium",
    summary:
      "USCIS signaled that more employment-based adjustment cases may be decided without an interview when the file is complete and background checks are clear.",
    actionNeeded:
      "Check whether your filing is document-complete and keep a copy of any medical and employment evidence ready in case your case is transferred.",
    statusLabel: "Guidance",
  },
  {
    id: "dos-reschedule-limits",
    title: "DOS posts revised appointment-rescheduling rules for selected consular posts",
    sourceAgency: "DOS",
    sourceUrl: "https://travel.state.gov/content/travel/en/us-visas.html",
    publishedDate: "2026-04-10",
    effectiveDate: "2026-04-15",
    updateType: "Consular operations",
    audienceTags: ["Visa Stamping", "Workers", "F-1 / OPT"],
    urgency: "High",
    summary:
      "Several posts are limiting how often applicants can rebook an interview slot before a fee lockout applies, which matters for travelers trying to optimize dates.",
    actionNeeded:
      "Avoid speculative rescheduling and confirm your document set before changing an appointment window.",
    statusLabel: "Effective",
  },
  {
    id: "stem-opt-reporting-proposal",
    title: "Federal Register notice proposes clearer STEM OPT employer-reporting language",
    sourceAgency: "Federal Register",
    sourceUrl: "https://www.federalregister.gov/",
    publishedDate: "2026-04-09",
    effectiveDate: "2026-06-01",
    updateType: "Proposed rule",
    audienceTags: ["F-1 / OPT"],
    urgency: "Medium",
    summary:
      "The proposal would reorganize employer attestation and reporting language to reduce confusion around material changes and training-plan updates.",
    actionNeeded:
      "Students and school officials should watch for whether new examples or revised deadlines become final after the comment period.",
    statusLabel: "Proposed",
  },
  {
    id: "n400-field-office-refresh",
    title: "USCIS refreshes N-400 field-office timing notes with new interview backlog language",
    sourceAgency: "USCIS",
    sourceUrl: "https://www.uscis.gov/citizenship",
    publishedDate: "2026-04-08",
    effectiveDate: "2026-04-08",
    updateType: "Processing update",
    audienceTags: ["Citizenship"],
    urgency: "Low",
    summary:
      "USCIS added clearer explanations about how transfers, same-day oath availability, and interview staffing can change the pace of naturalization cases.",
    actionNeeded:
      "Use local field-office timing as a guide only and keep travel plans flexible until your interview and oath are scheduled.",
    statusLabel: "Alert",
  },
  {
    id: "h1b-coe-guidance",
    title: "USCIS clarifies evidence expectations for H-1B change-of-employer filings",
    sourceAgency: "USCIS",
    sourceUrl: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    publishedDate: "2026-04-07",
    effectiveDate: "2026-04-07",
    updateType: "Filing guidance",
    audienceTags: ["Workers"],
    urgency: "High",
    summary:
      "The updated language emphasizes clear role descriptions, worksite details, and wage support for transitions between employers, especially for specialized assignments.",
    actionNeeded:
      "Review petition support letters and location details before filing or responding to a request for evidence.",
    statusLabel: "Guidance",
  },
  {
    id: "ead-renewal-alert",
    title: "USCIS posts reminder on automatic EAD renewal eligibility for adjustment applicants",
    sourceAgency: "USCIS",
    sourceUrl: "https://www.uscis.gov/i-765",
    publishedDate: "2026-04-05",
    effectiveDate: "2026-04-05",
    updateType: "Employment authorization",
    audienceTags: ["Green Card", "Workers", "F-1 / OPT"],
    urgency: "Medium",
    summary:
      "USCIS highlighted category-specific renewal rules and reminded applicants that not every card or filing category qualifies for an automatic extension.",
    actionNeeded:
      "Double-check your category code and filing timing before assuming work authorization continues automatically.",
    statusLabel: "Alert",
  },
  {
    id: "perm-modernization-final",
    title: "Federal Register posts final technical revisions tied to PERM modernization rollout",
    sourceAgency: "Federal Register",
    sourceUrl: "https://www.federalregister.gov/",
    publishedDate: "2026-04-03",
    effectiveDate: "2026-05-20",
    updateType: "Labor certification rule",
    audienceTags: ["Workers", "Green Card"],
    urgency: "Medium",
    summary:
      "The final revisions tighten language around recruitment evidence and filing corrections, but do not replace employer-specific legal review.",
    actionNeeded:
      "Employers should confirm document-retention and recruitment records are organized before filing new PERM cases.",
    statusLabel: "Final",
  },
  {
    id: "dos-document-checklist",
    title: "DOS updates interview document checklists for selected nonimmigrant visa categories",
    sourceAgency: "DOS",
    sourceUrl: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms.html",
    publishedDate: "2026-04-01",
    effectiveDate: "2026-04-12",
    updateType: "Interview prep",
    audienceTags: ["Visa Stamping", "Workers", "F-1 / OPT"],
    urgency: "Low",
    summary:
      "The refreshed checklist language focuses on DS-160 consistency, employer verification letters, and passport-validity reminders for applicants preparing to stamp abroad.",
    actionNeeded:
      "Make sure your DS-160, supporting letters, and travel dates all match before appearing for interview.",
    statusLabel: "Effective",
  },
];

export const processingRecords: ProcessingRecord[] = [
  {
    id: "perm-prep",
    form: "PERM",
    category: "Prevailing wage + recruitment prep",
    office: "DOL workflow summary",
    currentEstimateMonths: 10.4,
    priorEstimateMonths: 10.9,
    currentEstimateLabel: "10.4 months",
    priorEstimateLabel: "10.9 months",
    lastUpdated: "2026-04-11",
    note: "This is a readability summary of typical prep and review timing, not a government guarantee.",
    audienceTag: "Green Card",
    series: [11.4, 11.2, 11.1, 10.9, 10.7, 10.6, 10.4],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i140-eb2-niw",
    form: "I-140",
    category: "EB-2 NIW",
    office: "Texas Service Center",
    currentEstimateMonths: 7.3,
    priorEstimateMonths: 8.0,
    currentEstimateLabel: "7.3 months",
    priorEstimateLabel: "8.0 months",
    lastUpdated: "2026-04-10",
    note: "Premium processing can change the practical timeline for eligible filings.",
    audienceTag: "Green Card",
    series: [8.9, 8.8, 8.5, 8.2, 8.0, 7.6, 7.3],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i485-eb",
    form: "I-485",
    category: "Employment-based adjustment",
    office: "National Benefits Center / Field Office",
    currentEstimateMonths: 8.8,
    priorEstimateMonths: 8.1,
    currentEstimateLabel: "8.8 months",
    priorEstimateLabel: "8.1 months",
    lastUpdated: "2026-04-11",
    note: "Transfers, interview waivers, and medical timing can significantly change an individual case.",
    audienceTag: "Green Card",
    series: [7.5, 7.8, 8.0, 8.1, 8.3, 8.5, 8.8],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i765-c09",
    form: "I-765",
    category: "C09 pending I-485 EAD",
    office: "Potomac Service Center",
    currentEstimateMonths: 4.2,
    priorEstimateMonths: 4.7,
    currentEstimateLabel: "4.2 months",
    priorEstimateLabel: "4.7 months",
    lastUpdated: "2026-04-09",
    note: "Card production and biometrics reuse can add or remove time from the visible estimate.",
    audienceTag: "Green Card",
    series: [5.1, 5.0, 4.9, 4.8, 4.6, 4.4, 4.2],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i131-ap",
    form: "I-131",
    category: "Advance parole",
    office: "Nebraska Service Center",
    currentEstimateMonths: 5.7,
    priorEstimateMonths: 5.3,
    currentEstimateLabel: "5.7 months",
    priorEstimateLabel: "5.3 months",
    lastUpdated: "2026-04-08",
    note: "Travel document issuance remains sensitive to surges in concurrent green card filing volume.",
    audienceTag: "Green Card",
    series: [5.0, 5.1, 5.1, 5.2, 5.3, 5.5, 5.7],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "n400-dallas",
    form: "N-400",
    category: "Naturalization",
    office: "Dallas Field Office",
    currentEstimateMonths: 7.0,
    priorEstimateMonths: 7.5,
    currentEstimateLabel: "7.0 months",
    priorEstimateLabel: "7.5 months",
    lastUpdated: "2026-04-10",
    note: "Same-day oath availability is inconsistent and can make the local experience faster or slower than the posted average.",
    audienceTag: "Citizenship",
    series: [8.0, 7.9, 7.7, 7.5, 7.4, 7.2, 7.0],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "n400-san-jose",
    form: "N-400",
    category: "Naturalization",
    office: "San Jose Field Office",
    currentEstimateMonths: 8.1,
    priorEstimateMonths: 7.8,
    currentEstimateLabel: "8.1 months",
    priorEstimateLabel: "7.8 months",
    lastUpdated: "2026-04-10",
    note: "Interview staffing and oath scheduling patterns can create sudden month-to-month changes.",
    audienceTag: "Citizenship",
    series: [7.4, 7.5, 7.5, 7.7, 7.8, 8.0, 8.1],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i765-opt",
    form: "I-765",
    category: "Post-completion OPT",
    office: "Potomac Service Center",
    currentEstimateMonths: 3.1,
    priorEstimateMonths: 3.7,
    currentEstimateLabel: "3.1 months",
    priorEstimateLabel: "3.7 months",
    lastUpdated: "2026-04-09",
    note: "Seasonality around graduation cycles can change these estimates quickly.",
    audienceTag: "F-1 / OPT",
    series: [4.0, 3.9, 3.8, 3.7, 3.5, 3.3, 3.1],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i765-stem-opt",
    form: "I-765",
    category: "STEM OPT extension",
    office: "Potomac Service Center",
    currentEstimateMonths: 2.8,
    priorEstimateMonths: 3.0,
    currentEstimateLabel: "2.8 months",
    priorEstimateLabel: "3.0 months",
    lastUpdated: "2026-04-09",
    note: "RFEs and employer-training-plan corrections can extend the real timeline beyond the average.",
    audienceTag: "F-1 / OPT",
    series: [3.4, 3.3, 3.2, 3.1, 3.0, 2.9, 2.8],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
  {
    id: "i129-h1b-extension",
    form: "I-129",
    category: "H-1B extension",
    office: "California Service Center",
    currentEstimateMonths: 3.2,
    priorEstimateMonths: 3.0,
    currentEstimateLabel: "3.2 months",
    priorEstimateLabel: "3.0 months",
    lastUpdated: "2026-04-07",
    note: "Premium processing availability changes the practical decision window for many workers.",
    audienceTag: "Workers",
    series: [2.7, 2.8, 2.9, 3.0, 3.0, 3.1, 3.2],
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
  },
];

export const greenCardOverview: OverviewCardItem[] = [
  {
    id: "perm",
    title: "PERM",
    label: "Labor certification",
    stat: "10.4 mo mock average",
    description: "Employer-sponsored cases usually begin with recruitment and labor market testing before DOL filing.",
  },
  {
    id: "i140",
    title: "I-140",
    label: "Immigrant petition",
    stat: "7.3 mo at TSC",
    description: "This petition locks in the employment-based category and can be premium processed in eligible case types.",
  },
  {
    id: "i485",
    title: "I-485",
    label: "Adjustment of status",
    stat: "8.8 mo summary",
    description: "This is the step where an applicant seeks permanent residence from inside the United States.",
  },
  {
    id: "ead-ap",
    title: "EAD / AP",
    label: "Travel + work benefits",
    stat: "4.2 to 5.7 mo",
    description: "Interim work and travel documents often move on a different timeline than the green card itself.",
  },
  {
    id: "visa-bulletin",
    title: "Visa Bulletin",
    label: "Availability watch",
    stat: "Monthly movement",
    description: "Priority date movement determines when some applicants can file or receive final approval.",
  },
];

export const greenCardTimeline: TimelineItem[] = [
  {
    id: "stage-1",
    stage: "Case strategy and job review",
    timeframe: "Weeks 1 to 4",
    summary: "Confirm the employment category, job duties, and whether PERM, NIW, or another path is the right fit.",
    note: "This site summarizes the process but cannot replace personalized legal strategy.",
  },
  {
    id: "stage-2",
    stage: "PERM recruitment and filing",
    timeframe: "Months 1 to 8+",
    summary: "For many employer-sponsored cases, recruitment, prevailing wage, and the PERM filing come first.",
    note: "Case timing varies based on recruitment steps and DOL review.",
  },
  {
    id: "stage-3",
    stage: "I-140 petition",
    timeframe: "Months 8 to 16",
    summary: "USCIS reviews the immigrant petition and supporting evidence, including qualifications and employer eligibility.",
    note: "Premium processing can shorten this phase for some categories.",
  },
  {
    id: "stage-4",
    stage: "Priority date becomes current",
    timeframe: "Varies by category and chargeability",
    summary: "Applicants monitor the visa bulletin to know when filing or final approval is available.",
    note: "Movement can change from month to month without warning.",
  },
  {
    id: "stage-5",
    stage: "I-485, biometrics, and background checks",
    timeframe: "Months 16 to 26+",
    summary: "Adjustment applicants complete biometrics and wait for case review, transfer, or an interview decision.",
    note: "Medical exam timing and field office workload matter here.",
  },
  {
    id: "stage-6",
    stage: "Final decision and card production",
    timeframe: "Final weeks",
    summary: "Once approved, USCIS produces the green card and closes out the case.",
    note: "Approval notices and card production can arrive on different days.",
  },
];

export const citizenshipOverview: OverviewCardItem[] = [
  {
    id: "n400-overview",
    title: "N-400 filing",
    label: "Naturalization application",
    stat: "7.0 to 8.1 mo",
    description: "Timing often depends on local field-office capacity, interview scheduling, and oath availability.",
  },
  {
    id: "biometrics",
    title: "Biometrics reuse",
    label: "Fingerprint step",
    stat: "Often waived or reused",
    description: "Many applicants see biometrics reused, but some still receive a new appointment notice.",
  },
  {
    id: "oath",
    title: "Oath ceremony",
    label: "Final step",
    stat: "Same day in some offices",
    description: "Some offices schedule oath ceremonies immediately after interview while others separate them by weeks.",
  },
];

export const citizenshipTimeline: TimelineItem[] = [
  {
    id: "c-1",
    stage: "Filing",
    timeframe: "Day 1",
    summary: "Submit the N-400 and supporting records, then watch for receipt notices and account updates.",
    note: "Eligibility and document preparation still require individualized review.",
  },
  {
    id: "c-2",
    stage: "Biometrics",
    timeframe: "Weeks 2 to 8",
    summary: "USCIS either reuses prior biometrics or schedules a fingerprint appointment.",
    note: "A notice may arrive even when the online account updates slowly.",
  },
  {
    id: "c-3",
    stage: "Interview",
    timeframe: "Months 5 to 8",
    summary: "Applicants meet with a USCIS officer to review eligibility, travel, and background history.",
    note: "Local field office capacity is one of the biggest variables in this stage.",
  },
  {
    id: "c-4",
    stage: "Civics and English test",
    timeframe: "At interview",
    summary: "Most applicants complete the civics and English portions during the interview unless an exception applies.",
    note: "Results can be immediate or deferred if additional review is needed.",
  },
  {
    id: "c-5",
    stage: "Oath ceremony",
    timeframe: "Days to weeks after approval",
    summary: "The final ceremony turns approval into U.S. citizenship and ends the N-400 case.",
    note: "Do not make assumptions about travel timing until the oath notice is confirmed.",
  },
];

export const workVisaOverview: OverviewCardItem[] = [
  {
    id: "h1b",
    title: "H-1B",
    label: "Specialty occupation",
    stat: "Evidence focus shifting",
    description: "Recent updates emphasize job detail, worksite clarity, and maintaining clean support documentation.",
  },
  {
    id: "i129",
    title: "Extensions and transfers",
    label: "I-129 tracking",
    stat: "3.2 mo mock average",
    description: "Extension and change-of-employer timelines can look different across service centers and premium processing choices.",
  },
  {
    id: "stamping",
    title: "Visa stamping",
    label: "DOS + consular operations",
    stat: "Watch post-level alerts",
    description: "Interview scheduling practices and document expectations can shift faster than the visa rules themselves.",
  },
];

export const studentVisaOverview: OverviewCardItem[] = [
  {
    id: "f1-status",
    title: "F-1 maintenance",
    label: "Status basics",
    stat: "Term-by-term compliance",
    description: "Students need to keep enrollment, address updates, and training authorization records aligned throughout the year.",
  },
  {
    id: "opt",
    title: "OPT",
    label: "Work authorization after study",
    stat: "3.1 mo mock average",
    description: "Graduation-cycle spikes can change timing quickly, which matters for start dates and employer planning.",
  },
  {
    id: "stem-opt",
    title: "STEM OPT",
    label: "24-month extension",
    stat: "2.8 mo mock average",
    description: "Training plans, reporting, and employer details remain the most common sources of avoidable friction.",
  },
];

export const watchlistChips = [
  "H-1B",
  "I-140",
  "I-485",
  "EAD / AP",
  "N-400",
  "OPT",
  "STEM OPT",
  "Visa Stamping",
];

export const methodologyCards = [
  {
    id: "sources",
    title: "Source coverage",
    body: "Waypoint is designed to summarize official USCIS, DOS, and Federal Register publications in a cleaner, more readable format.",
  },
  {
    id: "cadence",
    title: "Update cadence",
    body: "Policy summaries and processing snapshots are mocked here, but the app is structured so automated ingestion can refresh content on a schedule later.",
  },
  {
    id: "scope",
    title: "Scope limits",
    body: "This product helps people understand patterns and terminology. It does not replace legal analysis for an individual case.",
  },
];
