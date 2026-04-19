import type { AppLanguage, AudienceTag, StatusLabel, Urgency } from "@/app/_lib/types";

export type PageIntroKey =
  | "policyTracker"
  | "processingTimes"
  | "greenCard"
  | "citizenship"
  | "workStudent"
  | "about";

type LanguageMetadata = {
  dir: "ltr" | "rtl";
  htmlLang: string;
  locale: string;
};

type JourneyProfileCopy = {
  title: string;
  intro: string;
  focus: string;
  keySignal: string;
  trendLabel: string;
};

type PageIntroCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

export type TranslationDictionary = {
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
  journeyProfiles: Record<AudienceTag, JourneyProfileCopy>;
  home: {
    startHere: string;
    choosePathTitle: string;
    choosePathDescription: string;
    selectedJourney: string;
    selectedJourneySupport: string;
    whatToWatch: string;
    processingFocus: string;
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
    localizationNote: string;
    fullDashboard: string;
    comparisonTable: string;
    comparisonTableDescription: string;
    office: string;
    trend: string;
    lastUpdated: string;
    form: string;
    category: string;
    current: string;
    steady: string;
    monthAbbrev: string;
    prioritySuffix: string;
    published: string;
    effective: string;
    impactedAudience: string;
    whatThisMeans: string;
    viewOfficialSource: string;
    allAudiences: string;
    allSources: string;
    anyUrgency: string;
    anyLabel: string;
    allForms: string;
    allCategories: string;
    allOffices: string;
    trendVsPrior: string;
    featuredNote: string;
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
  pageIntro: Record<PageIntroKey, PageIntroCopy>;
  greenCard: {
    journeySetup: string;
    title: string;
    description: string;
    precisionNote: string;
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
};

type TranslationOverrides = {
  siteTagline?: string;
  language?: Partial<TranslationDictionary["language"]>;
  nav?: Partial<TranslationDictionary["nav"]>;
  theme?: Partial<TranslationDictionary["theme"]>;
  hero?: Partial<TranslationDictionary["hero"]>;
  audiences?: Partial<TranslationDictionary["audiences"]>;
  journeyProfiles?: Partial<Record<AudienceTag, Partial<JourneyProfileCopy>>>;
  home?: Partial<TranslationDictionary["home"]>;
  common?: Partial<TranslationDictionary["common"]>;
  urgencyLabels?: Partial<TranslationDictionary["urgencyLabels"]>;
  statusLabels?: Partial<TranslationDictionary["statusLabels"]>;
  termsGate?: Partial<TranslationDictionary["termsGate"]>;
  footer?: Partial<TranslationDictionary["footer"]>;
  pageIntro?: Partial<Record<PageIntroKey, Partial<PageIntroCopy>>>;
  greenCard?: Partial<TranslationDictionary["greenCard"]>;
  policyTracker?: Partial<TranslationDictionary["policyTracker"]>;
  processing?: Partial<TranslationDictionary["processing"]>;
};

export const defaultLanguage: AppLanguage = "en";
export const languageStorageKey = "waypoint-language";

export const languageOptions: { value: AppLanguage; nativeLabel: string }[] = [
  { value: "en", nativeLabel: "English" },
  { value: "es", nativeLabel: "Español" },
  { value: "zh-Hans", nativeLabel: "中文（普通话）" },
  { value: "zh-Hant", nativeLabel: "中文（廣東話 / 繁體）" },
  { value: "hi", nativeLabel: "हिन्दी" },
  { value: "ar", nativeLabel: "العربية" },
];

const languageMetadata: Record<AppLanguage, LanguageMetadata> = {
  en: { dir: "ltr", htmlLang: "en", locale: "en-US" },
  es: { dir: "ltr", htmlLang: "es", locale: "es-US" },
  "zh-Hans": { dir: "ltr", htmlLang: "zh-CN", locale: "zh-CN" },
  "zh-Hant": { dir: "ltr", htmlLang: "zh-HK", locale: "zh-HK" },
  hi: { dir: "ltr", htmlLang: "hi", locale: "hi-IN" },
  ar: { dir: "rtl", htmlLang: "ar", locale: "ar" },
};

const english: TranslationDictionary = {
  siteTagline: "A calmer, clearer view of public immigration information.",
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
    about: "Terms / Methodology",
    termsButton: "Terms",
  },
  theme: {
    buttonLabel: "Toggle day and night mode",
    buttonText: "Day / Night",
  },
  hero: {
    badge: "Built for calmer immigration decisions",
    title: "Understand what changed, whether it affects you, and what to watch next.",
    description:
      "Waypoint turns dense public immigration updates into a cleaner, more empathetic experience so people can stay informed without feeling buried in agency pages.",
    primaryCta: "Choose my path",
    secondaryCta: "Open processing dashboard",
    steps: [
      "Choose the path that matches your situation.",
      "See the updates and timing signals that matter most right now.",
      "Use official sources with more confidence and less guesswork.",
    ],
  },
  audiences: {
    Workers: "Workers",
    "Green Card": "Green Card",
    Citizenship: "Citizenship",
    "F-1 / OPT": "Students",
    "Visa Stamping": "Visa Stamping",
  },
  journeyProfiles: {
    Workers: {
      title: "Worker path",
      intro: "Track employment filings, extensions, and interview planning with less noise.",
      focus: "USCIS adjudication pace, travel planning, and status-sensitive updates.",
      keySignal: "I-129 and stamping policy shifts",
      trendLabel: "Case movement and travel timing",
    },
    "Green Card": {
      title: "Green card path",
      intro: "Follow the employment-based green card journey with the terms that matter in practice.",
      focus: "Preference category, chargeability, visa bulletin movement, and adjustment timing.",
      keySignal: "PERM, I-140, I-485, EAD/AP, and bulletin movement",
      trendLabel: "Stage-by-stage case timing",
    },
    Citizenship: {
      title: "Citizenship path",
      intro: "Keep the naturalization journey readable from filing through oath.",
      focus: "N-400 timing, field-office variation, interview readiness, and ceremony scheduling.",
      keySignal: "N-400 processing and interview milestones",
      trendLabel: "Field-office timing patterns",
    },
    "F-1 / OPT": {
      title: "Student path",
      intro: "Stay on top of status maintenance, OPT timing, and school-to-work transitions.",
      focus: "Practical training deadlines, reporting obligations, and travel-related updates.",
      keySignal: "OPT, STEM OPT, and F-1 compliance guidance",
      trendLabel: "Student filing and decision timing",
    },
    "Visa Stamping": {
      title: "Consular path",
      intro: "See interview-related updates and travel considerations in one calmer view.",
      focus: "Consular notices, interview availability, document readiness, and travel risk.",
      keySignal: "DOS alerts and stamping preparation",
      trendLabel: "Interview and travel timing",
    },
  },
  home: {
    startHere: "Start here",
    choosePathTitle: "Choose the immigration path you want Waypoint to organize for you.",
    choosePathDescription:
      "Instead of asking you to sort through everything at once, Waypoint starts by narrowing the information to the journey you actually care about.",
    selectedJourney: "Selected journey",
    selectedJourneySupport:
      "This view is meant to help you orient yourself quickly, then move deeper only when you need more detail.",
    whatToWatch: "What to watch",
    processingFocus: "Processing focus",
    nextBestStepDescription:
      "Use this as your starting point, then continue into the full page for a clearer stage-by-stage view.",
    openThisJourney: "Open this journey",
    relevantNow: "Relevant now",
    relevantNowDescription:
      "The highest-signal mock updates for this audience, organized so you can scan first and read deeper only if needed.",
    timingSnapshot: "Timing snapshot",
    timingSnapshotDescription:
      "Readable timing summaries that help you understand what form or office may deserve closer attention.",
    typicalFormToWatch: "Typical form to watch",
    lastUpdatedPrefix: "Last updated",
    snapshotNote:
      "Official processing times vary by case facts and can change without notice. Waypoint is summarizing for readability only.",
    noTimingTitle: "No timing cards in this path yet",
    noTimingDescription:
      "This path currently leans more on policy and travel guidance than on form-by-form timing summaries.",
    viewPolicyTracker: "View policy tracker",
  },
  common: {
    seeAllUpdates: "See all updates",
    localizationNote: "Source summaries remain in English in this preview, while Waypoint interface text follows your selected language.",
    fullDashboard: "Full dashboard",
    comparisonTable: "Comparison table",
    comparisonTableDescription:
      "A direct comparison of current estimates, prior estimates, and the latest update date.",
    office: "Office",
    trend: "Trend",
    lastUpdated: "Last updated",
    form: "Form",
    category: "Category",
    current: "Current",
    steady: "Steady",
    monthAbbrev: "mo",
    prioritySuffix: "priority",
    published: "Published",
    effective: "Effective",
    impactedAudience: "Impacted audience",
    whatThisMeans: "What this means",
    viewOfficialSource: "View official source",
    allAudiences: "All audiences",
    allSources: "All sources",
    anyUrgency: "Any urgency",
    anyLabel: "Any label",
    allForms: "All forms",
    allCategories: "All categories",
    allOffices: "All offices",
    trendVsPrior: "Trend vs prior period",
    featuredNote: "Featured note",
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
    title: "Read this carefully before using Waypoint.",
    intro:
      "Waypoint is designed to help people understand public immigration information with less stress and more clarity. It is informational only and should not be treated as legal advice or a prediction of any individual case outcome.",
    doesTitle: "What Waypoint does",
    doesBody:
      "Summarizes public immigration information, timelines, and policy signals into a calmer, easier-to-read format.",
    doesNotTitle: "What Waypoint does not do",
    doesNotBody:
      "It does not replace an attorney, create an attorney-client relationship, or tell you what legal strategy to take.",
    simplifyTitle: "Why this matters",
    simplifyBody:
      "Immigration processes can be stressful and fast-changing. Waypoint is here to guide your reading, not to make legal decisions for you.",
    byContinuing: "By continuing, you agree to the Waypoint",
    checkbox: "I have read and agree to these terms.",
    reviewAnytime: "You can review the full terms, methodology, and disclaimer again at any time.",
    proceed: "Enter Waypoint",
  },
  footer: {
    headline: "Built to help people feel less lost while following immigration information.",
    description:
      "Waypoint organizes public immigration updates into a more readable experience for workers, students, applicants, and families trying to keep up without unnecessary stress.",
    explore: "Explore",
    sources: "Official sources",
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
        "Waypoint presents official timing signals in a cleaner format so users can understand patterns quickly, while still acknowledging that every case moves on its own facts.",
    },
    greenCard: {
      eyebrow: "Green Card",
      title: "Follow the employment-based green card journey with clearer stages, more accurate terms, and less noise.",
      description:
        "This page starts with the terms that matter most in practice: EB preference category, country of chargeability, visa bulletin row, and the stage that deserves your attention right now.",
    },
    citizenship: {
      eyebrow: "Citizenship",
      title: "Follow the N-400 journey with a simpler view of the steps applicants actually experience.",
      description:
        "This page turns naturalization into a clear sequence: filing, biometrics, interview, civics testing, oath, and local office timing patterns.",
    },
    workStudent: {
      eyebrow: "Work & Student Visas",
      title: "Keep work visas, F-1 status, OPT, STEM OPT, and stamping updates in one place.",
      description:
        "Workers and students often need both USCIS filing context and DOS interview context. This page separates those tracks while still showing where they intersect.",
    },
    about: {
      eyebrow: "Terms of Use / Methodology / Disclaimer",
      title: "Use Waypoint as a guide to public immigration information, not as a source of legal advice.",
      description:
        "This page explains the terms users agree to when entering the site, along with the product's methodology, scope limits, and informational intent.",
    },
  },
  greenCard: {
    journeySetup: "Journey setup",
    title: "Tailor the green card view to the path you are trying to understand.",
    description:
      "Start with the right employment-based category and chargeability column so the stage cards and timing context feel closer to the real journey people talk about.",
    precisionNote:
      "Waypoint uses official terms where they matter most, while still trying to explain the journey in plain English.",
    categoryLabel: "Employment-based category",
    chargeabilityLabel: "Country of chargeability / visa bulletin column",
    officialFraming: "Official framing",
    watchRowPrefix: "Watch this bulletin row",
    journeyStageCardsTitle: "Journey stage cards",
    journeyStageCardsDescription:
      "A compact look at the main steps in this path so users can understand sequence before diving into details.",
    timelineTitle: "Common journey timeline",
    timelineDescription:
      "A practical stage-by-stage summary of how this path usually moves, where delays can appear, and what often comes next.",
    relevantFeedTitle: "Relevant update feed",
    relevantFeedDescription:
      "Policy changes and alerts that are especially relevant to people following this part of the employment-based green card path.",
    pageIntentTitle: "Why this page exists",
    pageIntentBody1:
      "People following employment-based green card cases often have to keep multiple concepts in mind at once. This page is meant to reduce that cognitive load while staying accurate about the terms that matter.",
    officialSourcesLabel: "Official sources referenced",
  },
  policyTracker: {
    filterTitle: "Filter the updates that matter to you.",
    filterDescription:
      "Use these filters to narrow updates by audience, source, urgency, and label so you can focus on the notices most likely to matter.",
    audienceLabel: "Audience",
    sourceLabel: "Source",
    urgencyLabel: "Urgency",
    statusLabel: "Label",
    noResults: "No updates match this filter set yet.",
  },
  processing: {
    filterTitle: "Refine the timing view",
    filterDescription:
      "Adjust the form, category, and office filters to compare mock timing summaries in a cleaner layout.",
    formLabel: "Form",
    categoryLabel: "Category",
    officeLabel: "Office",
    featuredEstimate: "Featured estimate",
    fastest: "Fastest in current view",
    slowest: "Slowest in current view",
    currentTimingContext: "Current timing context",
    currentTimingContextDescription:
      "A readable list of the timing summaries in view, including the current estimate, prior estimate, and last update date.",
    readCarefully: "Read this carefully",
    readCarefullyBody:
      "Official processing times vary by case facts, service-center workload, and changing agency methodology. Waypoint summarizes for readability and orientation only.",
    lastUpdatedInView: "Last updated in current view",
  },
};

function createTranslation(overrides: TranslationOverrides): TranslationDictionary {
  return {
    ...english,
    ...overrides,
    language: { ...english.language, ...overrides.language },
    nav: { ...english.nav, ...overrides.nav },
    theme: { ...english.theme, ...overrides.theme },
    hero: {
      ...english.hero,
      ...overrides.hero,
      steps: overrides.hero?.steps ?? english.hero.steps,
    },
    audiences: { ...english.audiences, ...overrides.audiences },
    journeyProfiles: {
      ...english.journeyProfiles,
      ...Object.fromEntries(
        (Object.entries(overrides.journeyProfiles ?? {}) as Array<
          [AudienceTag, Partial<JourneyProfileCopy>]
        >).map(([key, value]) => [key, { ...english.journeyProfiles[key], ...value }]),
      ),
    } as Record<AudienceTag, JourneyProfileCopy>,
    home: { ...english.home, ...overrides.home },
    common: { ...english.common, ...overrides.common },
    urgencyLabels: { ...english.urgencyLabels, ...overrides.urgencyLabels },
    statusLabels: { ...english.statusLabels, ...overrides.statusLabels },
    termsGate: { ...english.termsGate, ...overrides.termsGate },
    footer: { ...english.footer, ...overrides.footer },
    pageIntro: {
      ...english.pageIntro,
      ...Object.fromEntries(
        (Object.entries(overrides.pageIntro ?? {}) as Array<
          [PageIntroKey, Partial<PageIntroCopy>]
        >).map(([key, value]) => [key, { ...english.pageIntro[key], ...value }]),
      ),
    } as Record<PageIntroKey, PageIntroCopy>,
    greenCard: { ...english.greenCard, ...overrides.greenCard },
    policyTracker: { ...english.policyTracker, ...overrides.policyTracker },
    processing: { ...english.processing, ...overrides.processing },
  };
}

const translations: Record<AppLanguage, TranslationDictionary> = {
  en: english,
  es: createTranslation({
    siteTagline: "Una forma más clara y tranquila de seguir información pública de inmigración.",
    language: { label: "Idioma" },
    nav: {
      home: "Inicio",
      policyTracker: "Cambios de política",
      processingTimes: "Tiempos de proceso",
      greenCard: "Residencia",
      citizenship: "Ciudadanía",
      workStudent: "Visas de trabajo y estudio",
      about: "Términos / Metodología",
      termsButton: "Términos",
    },
    theme: {
      buttonLabel: "Cambiar entre modo día y noche",
      buttonText: "Día / Noche",
    },
    hero: {
      badge: "Pensado para decisiones migratorias más tranquilas",
      title: "Entiende qué cambió, si te afecta y qué debes vigilar después.",
      description:
        "Waypoint convierte actualizaciones migratorias densas en una experiencia más clara y humana para que las personas puedan mantenerse informadas sin sentirse abrumadas.",
      primaryCta: "Elegir mi camino",
      secondaryCta: "Abrir panel de tiempos",
      steps: [
        "Elige el camino que coincide con tu situación.",
        "Mira las actualizaciones y señales de tiempo que más importan ahora.",
        "Usa las fuentes oficiales con más confianza y menos adivinanzas.",
      ],
    },
    audiences: {
      Workers: "Trabajadores",
      "Green Card": "Residencia",
      Citizenship: "Ciudadanía",
      "F-1 / OPT": "Estudiantes",
      "Visa Stamping": "Sellado de visa",
    },
    journeyProfiles: {
      Workers: {
        title: "Ruta laboral",
        intro: "Sigue trámites de empleo, extensiones y planes de entrevista con menos ruido.",
        focus: "Ritmo de USCIS, planificación de viajes y cambios sensibles al estatus.",
        keySignal: "Cambios en I-129 y políticas de estampado",
        trendLabel: "Movimiento del caso y tiempos de viaje",
      },
      "Green Card": {
        title: "Ruta de residencia",
        intro: "Sigue la ruta de residencia basada en empleo con términos más claros.",
        focus: "Categoría preferencial, país de carga, boletín de visas y ajuste de estatus.",
        keySignal: "PERM, I-140, I-485, EAD/AP y movimiento del boletín",
        trendLabel: "Tiempos por etapa",
      },
      Citizenship: {
        title: "Ruta de ciudadanía",
        intro: "Mantén legible la naturalización desde la solicitud hasta la ceremonia.",
        focus: "N-400, diferencias por oficina local, entrevista y juramento.",
        keySignal: "Procesamiento N-400 e hitos de entrevista",
        trendLabel: "Patrones por oficina local",
      },
      "F-1 / OPT": {
        title: "Ruta estudiantil",
        intro: "Mantente al día con mantenimiento de estatus, OPT y transición a trabajo.",
        focus: "Fechas de entrenamiento práctico, reportes y viajes.",
        keySignal: "OPT, STEM OPT y cumplimiento F-1",
        trendLabel: "Tiempos de decisiones estudiantiles",
      },
      "Visa Stamping": {
        title: "Ruta consular",
        intro: "Reúne actualizaciones de entrevista y viaje en una sola vista tranquila.",
        focus: "Avisos consulares, disponibilidad de entrevistas y documentos.",
        keySignal: "Alertas del DOS y preparación para estampado",
        trendLabel: "Tiempos de entrevista y viaje",
      },
    },
    home: {
      startHere: "Empieza aquí",
      choosePathTitle: "Elige la ruta migratoria que quieres que Waypoint organice para ti.",
      choosePathDescription:
        "En lugar de mostrarte todo al mismo tiempo, Waypoint empieza reduciendo la información al camino que realmente te importa.",
      selectedJourney: "Ruta seleccionada",
      selectedJourneySupport:
        "Esta vista está pensada para orientarte rápido y profundizar solo cuando lo necesites.",
      whatToWatch: "Qué vigilar",
      processingFocus: "Enfoque de tiempos",
      nextBestStepDescription:
        "Úsalo como punto de partida y luego entra en la página completa para una vista más clara por etapas.",
      openThisJourney: "Abrir esta ruta",
      relevantNow: "Relevante ahora",
      relevantNowDescription:
        "Las actualizaciones de mayor señal para esta audiencia, organizadas para escanear primero y leer más a fondo solo si hace falta.",
      timingSnapshot: "Resumen de tiempos",
      timingSnapshotDescription:
        "Resumen legible de tiempos para entender qué formulario u oficina merece más atención.",
      typicalFormToWatch: "Formulario típico a vigilar",
      lastUpdatedPrefix: "Actualizado",
      snapshotNote:
        "Los tiempos oficiales varían según cada caso y pueden cambiar sin aviso. Waypoint solo resume para facilitar la lectura.",
      noTimingTitle: "Todavía no hay tarjetas de tiempo para esta ruta",
      noTimingDescription:
        "Esta ruta depende más de alertas de política y viaje que de resúmenes por formulario.",
      viewPolicyTracker: "Ver cambios de política",
    },
    common: {
      seeAllUpdates: "Ver todas las actualizaciones",
      localizationNote:
        "Los resúmenes de contenido siguen en inglés en esta vista previa, mientras que la interfaz de Waypoint usa tu idioma seleccionado.",
      fullDashboard: "Panel completo",
      comparisonTable: "Tabla comparativa",
      comparisonTableDescription:
        "Una comparación directa de estimaciones actuales, estimaciones previas y la fecha de actualización más reciente.",
      office: "Oficina",
      trend: "Tendencia",
      lastUpdated: "Última actualización",
      form: "Formulario",
      category: "Categoría",
      current: "Actual",
      steady: "Sin cambios",
      prioritySuffix: "prioridad",
      published: "Publicado",
      effective: "Vigente",
      impactedAudience: "Audiencia afectada",
      whatThisMeans: "Qué significa esto",
      viewOfficialSource: "Ver fuente oficial",
      allAudiences: "Todas las audiencias",
      allSources: "Todas las fuentes",
      anyUrgency: "Cualquier urgencia",
      anyLabel: "Cualquier etiqueta",
      allForms: "Todos los formularios",
      allCategories: "Todas las categorías",
      allOffices: "Todas las oficinas",
      trendVsPrior: "Tendencia vs. periodo previo",
      featuredNote: "Nota destacada",
    },
    urgencyLabels: { High: "Alta", Medium: "Media", Low: "Baja" },
    termsGate: {
      eyebrow: "Términos de uso y aviso",
      title: "Lee esto con atención antes de usar Waypoint.",
      intro:
        "Waypoint está diseñado para ayudar a las personas a entender información pública de inmigración con menos estrés y más claridad. Es solo informativo y no debe tratarse como asesoría legal ni como predicción del resultado de un caso.",
      doesTitle: "Lo que hace Waypoint",
      doesBody:
        "Resume información pública, cronogramas y señales de política en un formato más calmado y fácil de leer.",
      doesNotTitle: "Lo que no hace",
      doesNotBody:
        "No sustituye a un abogado, no crea una relación abogado-cliente y no te dice qué estrategia legal seguir.",
      simplifyTitle: "Por qué importa",
      simplifyBody:
        "Los procesos migratorios pueden ser estresantes y cambiantes. Waypoint guía tu lectura, pero no toma decisiones legales por ti.",
      byContinuing: "Al continuar, aceptas los",
      checkbox: "He leído y acepto estos términos.",
      reviewAnytime: "Puedes revisar los términos, la metodología y el aviso completo en cualquier momento.",
      proceed: "Entrar a Waypoint",
    },
    footer: {
      headline: "Diseñado para que las personas se sientan menos perdidas al seguir información migratoria.",
      description:
        "Waypoint organiza actualizaciones migratorias públicas en una experiencia más clara para trabajadores, estudiantes, solicitantes y familias.",
      explore: "Explorar",
      sources: "Fuentes oficiales",
    },
    pageIntro: {
      policyTracker: {
        eyebrow: "Cambios de política",
        title: "Sigue cambios oficiales sin tener que descifrar cada aviso por tu cuenta.",
        description:
          "Esta página está organizada para lectura rápida: qué cambió, cuándo se publicó, a quién afecta, cuán urgente parece y dónde está la fuente oficial.",
      },
      processingTimes: {
        eyebrow: "Panel de tiempos de proceso",
        title: "Compara resúmenes legibles de tiempos entre formularios, categorías y oficinas.",
        description:
          "Waypoint presenta señales oficiales de tiempo en un formato más claro para entender patrones con rapidez, reconociendo que cada caso depende de sus propios hechos.",
      },
      greenCard: {
        eyebrow: "Residencia",
        title: "Sigue la ruta de residencia basada en empleo con etapas más claras, términos más precisos y menos ruido.",
        description:
          "Esta página empieza con los términos que más importan en la práctica: categoría EB, país de carga, fila del boletín y etapa que merece tu atención ahora.",
      },
      citizenship: {
        eyebrow: "Ciudadanía",
        title: "Sigue la ruta N-400 con una vista más simple de los pasos que realmente viven los solicitantes.",
      },
      workStudent: {
        eyebrow: "Visas de trabajo y estudio",
        title: "Mantén visas de trabajo, F-1, OPT, STEM OPT y estampado en un solo lugar.",
      },
      about: {
        eyebrow: "Términos de uso / Metodología / Aviso",
        title: "Usa Waypoint como guía de información pública migratoria, no como fuente de asesoría legal.",
      },
    },
    greenCard: {
      journeySetup: "Configuración del recorrido",
      title: "Ajusta la vista de residencia al camino que quieres entender.",
      description:
        "Empieza con la categoría basada en empleo y la columna correcta para que las etapas y el contexto se acerquen más al recorrido real.",
      precisionNote:
        "Waypoint usa términos oficiales donde más importan, mientras intenta explicar el proceso en lenguaje sencillo.",
      categoryLabel: "Categoría basada en empleo",
      chargeabilityLabel: "País de carga / columna del boletín",
      officialFraming: "Marco oficial",
      watchRowPrefix: "Sigue esta fila del boletín",
      journeyStageCardsTitle: "Tarjetas de etapas",
      journeyStageCardsDescription:
        "Una vista compacta de los pasos principales para entender la secuencia antes de entrar en detalles.",
      timelineTitle: "Cronología común",
      timelineDescription:
        "Un resumen práctico paso a paso de cómo suele avanzar este camino, dónde aparecen demoras y qué sigue con frecuencia.",
      relevantFeedTitle: "Actualizaciones relevantes",
      relevantFeedDescription:
        "Cambios de política y alertas especialmente relevantes para este tramo de la ruta EB.",
      pageIntentTitle: "Por qué existe esta página",
      pageIntentBody1:
        "Las personas que siguen casos EB suelen tener que manejar varios conceptos al mismo tiempo. Esta página intenta reducir esa carga mental sin perder precisión.",
      officialSourcesLabel: "Fuentes oficiales referenciadas",
    },
    policyTracker: {
      filterTitle: "Filtra las actualizaciones que te importan.",
      filterDescription:
        "Usa estos filtros para reducir actualizaciones por audiencia, fuente, urgencia y etiqueta.",
      audienceLabel: "Audiencia",
      sourceLabel: "Fuente",
      urgencyLabel: "Urgencia",
      statusLabel: "Etiqueta",
      noResults: "Todavía no hay actualizaciones que coincidan con estos filtros.",
    },
    processing: {
      filterTitle: "Ajusta la vista de tiempos",
      filterDescription:
        "Ajusta formulario, categoría y oficina para comparar resúmenes de tiempos en un diseño más limpio.",
      formLabel: "Formulario",
      categoryLabel: "Categoría",
      officeLabel: "Oficina",
      featuredEstimate: "Estimación destacada",
      fastest: "Más rápido en esta vista",
      slowest: "Más lento en esta vista",
      currentTimingContext: "Contexto actual de tiempos",
      currentTimingContextDescription:
        "Una lista legible de los tiempos en esta vista, con estimación actual, estimación previa y fecha de última actualización.",
      readCarefully: "Lee esto con atención",
      readCarefullyBody:
        "Los tiempos oficiales varían por hechos del caso, carga de trabajo y metodología de la agencia. Waypoint resume solo para orientación.",
      lastUpdatedInView: "Última actualización en esta vista",
    },
  }),
  "zh-Hans": createTranslation({
    siteTagline: "以更平静、更清晰的方式查看公开移民信息。",
    language: { label: "语言" },
    nav: {
      home: "首页",
      policyTracker: "政策追踪",
      processingTimes: "审理时间",
      greenCard: "绿卡",
      citizenship: "入籍",
      workStudent: "工作与学生签证",
      about: "条款 / 方法",
      termsButton: "条款",
    },
    theme: {
      buttonLabel: "切换白天和夜间模式",
      buttonText: "日 / 夜",
    },
    hero: {
      badge: "为更从容的移民决策而设计",
      title: "了解发生了什么变化、是否影响你，以及下一步该关注什么。",
      description:
        "Waypoint 把复杂的公开移民更新整理成更清晰、更有人情味的体验，让用户不必埋在机构网页里也能及时了解信息。",
      primaryCta: "选择我的路径",
      secondaryCta: "打开审理时间面板",
      steps: [
        "选择最符合你情况的路径。",
        "查看现在最值得关注的更新和时间信号。",
        "更有把握地使用官方来源，减少猜测。",
      ],
    },
    audiences: {
      Workers: "工作人士",
      "Green Card": "绿卡",
      Citizenship: "入籍",
      "F-1 / OPT": "学生",
      "Visa Stamping": "签证面签",
    },
    home: {
      startHere: "从这里开始",
      choosePathTitle: "选择你希望 Waypoint 帮你整理的信息路径。",
      choosePathDescription:
        "Waypoint 不会一开始就把所有信息堆给你，而是先聚焦到你真正关心的移民路径。",
      selectedJourney: "已选路径",
      selectedJourneySupport: "这部分帮助你先快速定位，再在需要时深入阅读。",
      whatToWatch: "重点关注",
      processingFocus: "时间重点",
      nextBestStepDescription: "先把这里当作起点，再进入完整页面查看更清晰的阶段信息。",
      openThisJourney: "打开此路径",
      relevantNow: "当前相关",
      relevantNowDescription: "面向该群体的高信号更新，方便先扫读，再决定是否深入查看。",
      timingSnapshot: "时间概览",
      timingSnapshotDescription: "用更易读的方式展示哪些表格或办公室更值得关注。",
      typicalFormToWatch: "通常需要关注的表格",
      lastUpdatedPrefix: "更新于",
      snapshotNote: "官方审理时间会因个案情况而变化，Waypoint 仅为便于理解而做摘要。",
      noTimingTitle: "该路径目前暂无时间卡片",
      noTimingDescription: "这条路径目前更依赖政策和出行提醒，而不是按表格划分的时间摘要。",
      viewPolicyTracker: "查看政策追踪",
    },
    common: {
      seeAllUpdates: "查看全部更新",
      localizationNote: "当前预览中，来源摘要仍为英文，但 Waypoint 界面会按你选择的语言显示。",
      fullDashboard: "完整面板",
      comparisonTable: "对比表",
      comparisonTableDescription: "直接比较当前估计、之前估计和最近更新时间。",
      office: "办公室",
      trend: "趋势",
      lastUpdated: "最近更新",
      form: "表格",
      category: "类别",
      current: "当前",
      steady: "持平",
      prioritySuffix: "优先级",
      published: "发布日期",
      effective: "生效日期",
      impactedAudience: "受影响人群",
      whatThisMeans: "这意味着什么",
      viewOfficialSource: "查看官方来源",
      allAudiences: "全部人群",
      allSources: "全部来源",
      anyUrgency: "任何紧急程度",
      anyLabel: "任何标签",
      allForms: "全部表格",
      allCategories: "全部类别",
      allOffices: "全部办公室",
      trendVsPrior: "与上一周期相比",
      featuredNote: "重点说明",
    },
    urgencyLabels: { High: "高", Medium: "中", Low: "低" },
    termsGate: {
      eyebrow: "使用条款与免责声明",
      title: "使用 Waypoint 前请先仔细阅读。",
      intro:
        "Waypoint 旨在帮助用户以更清晰、更少压力的方式理解公开移民信息。它仅供参考，不构成法律建议，也不预测任何个案结果。",
      doesTitle: "Waypoint 会做什么",
      doesBody: "把公开移民信息、时间线和政策信号整理成更平静、更容易阅读的格式。",
      doesNotTitle: "Waypoint 不会做什么",
      doesNotBody: "它不能替代律师，不建立律师与客户关系，也不会告诉你应采取何种法律策略。",
      simplifyTitle: "为什么重要",
      simplifyBody: "移民流程常常紧张且变化快。Waypoint 旨在帮助你理解，而不是替你作法律决定。",
      byContinuing: "继续即表示你同意 Waypoint 的",
      checkbox: "我已阅读并同意这些条款。",
      reviewAnytime: "你可以随时再次查看完整条款、方法和免责声明。",
      proceed: "进入 Waypoint",
    },
    footer: {
      headline: "帮助人在追踪移民信息时少一些迷失感。",
      description: "Waypoint 为工作人士、学生、申请人和家庭整理公开移民更新，尽量减少不必要的压力。",
      explore: "浏览",
      sources: "官方来源",
    },
  }),
  "zh-Hant": createTranslation({
    siteTagline: "以更平靜、更清楚的方式查看公開移民資訊。",
    language: { label: "語言" },
    nav: {
      home: "首頁",
      policyTracker: "政策追蹤",
      processingTimes: "審理時間",
      greenCard: "綠卡",
      citizenship: "入籍",
      workStudent: "工作與學生簽證",
      about: "條款 / 方法",
      termsButton: "條款",
    },
    theme: {
      buttonLabel: "切換日間與夜間模式",
      buttonText: "日 / 夜",
    },
    hero: {
      badge: "為更從容的移民決策而設計",
      title: "了解發生了什麼變化、是否影響你，以及下一步該關注什麼。",
      description:
        "Waypoint 把複雜的公開移民更新整理成更清楚、更有人味的體驗，讓使用者不必埋在機構網頁裡也能掌握資訊。",
      primaryCta: "選擇我的路徑",
      secondaryCta: "開啟審理時間面板",
      steps: [
        "選擇最符合你情況的路徑。",
        "查看現在最值得留意的更新與時間訊號。",
        "更有把握地使用官方來源，減少猜測。",
      ],
    },
    audiences: {
      Workers: "工作人士",
      "Green Card": "綠卡",
      Citizenship: "入籍",
      "F-1 / OPT": "學生",
      "Visa Stamping": "簽證面談",
    },
    home: {
      startHere: "從這裡開始",
      choosePathTitle: "選擇你希望 Waypoint 為你整理的移民路徑。",
      choosePathDescription:
        "Waypoint 不會一開始就把所有資訊堆給你，而是先聚焦到你真正關心的路徑。",
      selectedJourney: "已選路徑",
      selectedJourneySupport: "這個視圖幫助你先快速定位，再在需要時深入閱讀。",
      whatToWatch: "重點關注",
      processingFocus: "時間重點",
      nextBestStepDescription: "先把這裡當作起點，再進入完整頁面查看更清楚的階段資訊。",
      openThisJourney: "打開此路徑",
      relevantNow: "目前相關",
      relevantNowDescription: "面向此群體的高訊號更新，方便先快速瀏覽，再決定是否深入查看。",
      timingSnapshot: "時間摘要",
      timingSnapshotDescription: "用更容易閱讀的方式顯示哪些表格或辦公室值得多留意。",
      typicalFormToWatch: "通常要留意的表格",
      lastUpdatedPrefix: "更新於",
      snapshotNote: "官方審理時間會因個案情況而變動，Waypoint 僅為方便理解而做摘要。",
      noTimingTitle: "此路徑目前沒有時間卡片",
      noTimingDescription: "這條路徑目前更依賴政策與出行提醒，而不是按表格分類的時間摘要。",
      viewPolicyTracker: "查看政策追蹤",
    },
    common: {
      seeAllUpdates: "查看全部更新",
      localizationNote: "目前預覽中，來源摘要仍為英文，但 Waypoint 介面會依你選擇的語言顯示。",
      fullDashboard: "完整面板",
      comparisonTable: "比較表",
      comparisonTableDescription: "直接比較目前估計、之前估計與最近更新日期。",
      office: "辦公室",
      trend: "趨勢",
      lastUpdated: "最近更新",
      form: "表格",
      category: "類別",
      current: "目前",
      steady: "持平",
      prioritySuffix: "優先級",
      published: "發布日期",
      effective: "生效日期",
      impactedAudience: "受影響人群",
      whatThisMeans: "這代表什麼",
      viewOfficialSource: "查看官方來源",
      allAudiences: "全部人群",
      allSources: "全部來源",
      anyUrgency: "任何緊急程度",
      anyLabel: "任何標籤",
      allForms: "全部表格",
      allCategories: "全部類別",
      allOffices: "全部辦公室",
      trendVsPrior: "與上一週期相比",
      featuredNote: "重點說明",
    },
    urgencyLabels: { High: "高", Medium: "中", Low: "低" },
    termsGate: {
      eyebrow: "使用條款與免責聲明",
      title: "使用 Waypoint 前請先仔細閱讀。",
      intro:
        "Waypoint 的目的是幫助使用者以更清楚、壓力更小的方式理解公開移民資訊。它僅供參考，不構成法律建議，也不預測個案結果。",
      doesTitle: "Waypoint 會做什麼",
      doesBody: "把公開移民資訊、時間線與政策訊號整理成更平靜、更好讀的格式。",
      doesNotTitle: "Waypoint 不會做什麼",
      doesNotBody: "它不能取代律師，不建立律師與客戶關係，也不會告訴你應採取何種法律策略。",
      simplifyTitle: "為什麼重要",
      simplifyBody: "移民流程常常緊張且變化快。Waypoint 是幫助你理解，不是替你做法律決定。",
      byContinuing: "繼續即表示你同意 Waypoint 的",
      checkbox: "我已閱讀並同意這些條款。",
      reviewAnytime: "你可以隨時再次查看完整條款、方法與免責聲明。",
      proceed: "進入 Waypoint",
    },
    footer: {
      headline: "幫助人在追蹤移民資訊時少一些迷失感。",
      description: "Waypoint 為工作人士、學生、申請人與家庭整理公開移民更新，盡量減少不必要的壓力。",
      explore: "瀏覽",
      sources: "官方來源",
    },
  }),
  hi: createTranslation({
    siteTagline: "सार्वजनिक इमिग्रेशन जानकारी को समझने का एक अधिक शांत और स्पष्ट तरीका।",
    language: { label: "भाषा" },
    nav: {
      home: "होम",
      policyTracker: "पॉलिसी ट्रैकर",
      processingTimes: "प्रोसेसिंग समय",
      greenCard: "ग्रीन कार्ड",
      citizenship: "नागरिकता",
      workStudent: "वर्क और स्टूडेंट वीज़ा",
      about: "शर्तें / पद्धति",
      termsButton: "शर्तें",
    },
    theme: {
      buttonLabel: "डे और नाइट मोड बदलें",
      buttonText: "दिन / रात",
    },
    hero: {
      badge: "शांत इमिग्रेशन निर्णयों के लिए बनाया गया",
      title: "समझें क्या बदला, क्या उसका असर आप पर पड़ता है, और आगे क्या देखना है।",
      description:
        "Waypoint जटिल सार्वजनिक इमिग्रेशन अपडेट को अधिक स्पष्ट और सहानुभूतिपूर्ण अनुभव में बदलता है ताकि लोग एजेंसी साइटों में उलझे बिना जानकारी पा सकें।",
      primaryCta: "मेरा रास्ता चुनें",
      secondaryCta: "प्रोसेसिंग डैशबोर्ड खोलें",
      steps: [
        "अपनी स्थिति से मेल खाने वाला रास्ता चुनें।",
        "वे अपडेट और समय संकेत देखें जो अभी सबसे ज़्यादा मायने रखते हैं।",
        "आधिकारिक स्रोतों का उपयोग अधिक भरोसे और कम अनुमान के साथ करें।",
      ],
    },
    audiences: {
      Workers: "वर्कर्स",
      "Green Card": "ग्रीन कार्ड",
      Citizenship: "नागरिकता",
      "F-1 / OPT": "छात्र",
      "Visa Stamping": "वीज़ा स्टैम्पिंग",
    },
    home: {
      startHere: "यहाँ से शुरू करें",
      choosePathTitle: "वह इमिग्रेशन रास्ता चुनें जिसे आप चाहते हैं कि Waypoint आपके लिए व्यवस्थित करे।",
      choosePathDescription:
        "सब कुछ एक साथ दिखाने के बजाय, Waypoint पहले उसी यात्रा पर ध्यान देता है जो वास्तव में आपके लिए मायने रखती है।",
      selectedJourney: "चुनी गई यात्रा",
      selectedJourneySupport: "यह दृश्य आपको जल्दी से समझने में मदद करता है, फिर ज़रूरत पड़ने पर गहराई में जाने देता है।",
      whatToWatch: "किस पर नज़र रखें",
      processingFocus: "प्रोसेसिंग फोकस",
      nextBestStepDescription: "इसे शुरुआती बिंदु की तरह उपयोग करें, फिर पूरी यात्रा देखने के लिए संबंधित पेज खोलें।",
      openThisJourney: "यह यात्रा खोलें",
      relevantNow: "अभी प्रासंगिक",
      relevantNowDescription: "इस समूह के लिए सबसे उपयोगी मॉक अपडेट, ताकि आप पहले स्कैन कर सकें और फिर ज़रूरत हो तो विस्तार से पढ़ें।",
      timingSnapshot: "समय सारांश",
      timingSnapshotDescription: "पढ़ने में आसान समय सारांश जो बताते हैं कि किस फॉर्म या ऑफिस पर अधिक ध्यान देना चाहिए।",
      typicalFormToWatch: "ध्यान देने वाला सामान्य फॉर्म",
      lastUpdatedPrefix: "अंतिम अपडेट",
      snapshotNote: "आधिकारिक प्रोसेसिंग समय प्रत्येक केस के तथ्यों के अनुसार बदलते हैं। Waypoint केवल पढ़ने की सुविधा के लिए सारांश देता है।",
      noTimingTitle: "इस रास्ते में अभी समय कार्ड उपलब्ध नहीं हैं",
      noTimingDescription: "यह रास्ता फिलहाल फॉर्म-आधारित समय सारांश से अधिक नीति और यात्रा मार्गदर्शन पर निर्भर है।",
      viewPolicyTracker: "पॉलिसी ट्रैकर देखें",
    },
    common: {
      seeAllUpdates: "सभी अपडेट देखें",
      localizationNote: "इस प्रीव्यू में स्रोत सारांश अभी अंग्रेज़ी में हैं, लेकिन Waypoint इंटरफ़ेस आपकी चुनी हुई भाषा में दिखता है।",
      fullDashboard: "पूरा डैशबोर्ड",
      comparisonTable: "तुलना तालिका",
      comparisonTableDescription: "वर्तमान अनुमान, पिछले अनुमान और सबसे हाल की अपडेट तिथि की सीधी तुलना।",
      office: "ऑफिस",
      trend: "रुझान",
      lastUpdated: "अंतिम अपडेट",
      form: "फॉर्म",
      category: "श्रेणी",
      current: "वर्तमान",
      steady: "स्थिर",
      prioritySuffix: "प्राथमिकता",
      published: "प्रकाशित",
      effective: "प्रभावी",
      impactedAudience: "प्रभावित समूह",
      whatThisMeans: "इसका क्या मतलब है",
      viewOfficialSource: "आधिकारिक स्रोत देखें",
      allAudiences: "सभी समूह",
      allSources: "सभी स्रोत",
      anyUrgency: "कोई भी तात्कालिकता",
      anyLabel: "कोई भी लेबल",
      allForms: "सभी फॉर्म",
      allCategories: "सभी श्रेणियाँ",
      allOffices: "सभी ऑफिस",
      trendVsPrior: "पिछली अवधि की तुलना में",
      featuredNote: "मुख्य नोट",
    },
    urgencyLabels: { High: "उच्च", Medium: "मध्यम", Low: "निम्न" },
    termsGate: {
      eyebrow: "उपयोग की शर्तें और अस्वीकरण",
      title: "Waypoint उपयोग करने से पहले इसे ध्यान से पढ़ें।",
      intro:
        "Waypoint का उद्देश्य सार्वजनिक इमिग्रेशन जानकारी को कम तनाव और अधिक स्पष्टता के साथ समझने में मदद करना है। यह केवल जानकारी के लिए है और इसे कानूनी सलाह नहीं माना जाना चाहिए।",
      doesTitle: "Waypoint क्या करता है",
      doesBody: "सार्वजनिक इमिग्रेशन जानकारी, समयरेखाएँ और नीति संकेतों को अधिक शांत और आसान प्रारूप में प्रस्तुत करता है।",
      doesNotTitle: "Waypoint क्या नहीं करता",
      doesNotBody: "यह वकील का विकल्प नहीं है, वकील-ग्राहक संबंध नहीं बनाता, और कानूनी रणनीति तय नहीं करता।",
      simplifyTitle: "यह क्यों महत्वपूर्ण है",
      simplifyBody: "इमिग्रेशन प्रक्रिया तनावपूर्ण और बदलती हुई हो सकती है। Waypoint पढ़ने में मदद करता है, कानूनी निर्णय नहीं लेता।",
      byContinuing: "आगे बढ़कर आप Waypoint की",
      checkbox: "मैंने इन शर्तों को पढ़ लिया है और मैं सहमत हूँ।",
      reviewAnytime: "आप कभी भी पूरी शर्तें, पद्धति और अस्वीकरण फिर से देख सकते हैं।",
      proceed: "Waypoint में प्रवेश करें",
    },
    footer: {
      headline: "इमिग्रेशन जानकारी देखते समय लोगों को कम खोया हुआ महसूस कराने के लिए बनाया गया।",
      description: "Waypoint वर्कर्स, छात्रों, आवेदकों और परिवारों के लिए सार्वजनिक इमिग्रेशन अपडेट को अधिक साफ़ अनुभव में व्यवस्थित करता है।",
      explore: "एक्सप्लोर",
      sources: "आधिकारिक स्रोत",
    },
  }),
  ar: createTranslation({
    siteTagline: "طريقة أكثر هدوءاً ووضوحاً لمتابعة معلومات الهجرة العامة.",
    language: { label: "اللغة" },
    nav: {
      home: "الرئيسية",
      policyTracker: "متابعة السياسات",
      processingTimes: "أوقات المعالجة",
      greenCard: "البطاقة الخضراء",
      citizenship: "الجنسية",
      workStudent: "تأشيرات العمل والدراسة",
      about: "الشروط / المنهجية",
      termsButton: "الشروط",
    },
    theme: {
      buttonLabel: "تبديل وضع النهار والليل",
      buttonText: "نهار / ليل",
    },
    hero: {
      badge: "مصمم لقرارات هجرة أكثر هدوءاً",
      title: "افهم ما الذي تغيّر، وهل يؤثر عليك، وما الذي ينبغي متابعته بعد ذلك.",
      description:
        "يحّول Waypoint تحديثات الهجرة العامة المعقدة إلى تجربة أوضح وأكثر إنسانية حتى يبقى الناس على اطلاع دون الضياع داخل مواقع الجهات الرسمية.",
      primaryCta: "اختر مساري",
      secondaryCta: "افتح لوحة المعالجة",
      steps: [
        "اختر المسار الذي يناسب وضعك.",
        "شاهد التحديثات وإشارات الوقت الأهم الآن.",
        "استخدم المصادر الرسمية بثقة أكبر وتخمين أقل.",
      ],
    },
    audiences: {
      Workers: "العمال",
      "Green Card": "البطاقة الخضراء",
      Citizenship: "الجنسية",
      "F-1 / OPT": "الطلاب",
      "Visa Stamping": "ختم التأشيرة",
    },
    home: {
      startHere: "ابدأ من هنا",
      choosePathTitle: "اختر مسار الهجرة الذي تريد أن ينظمه Waypoint لك.",
      choosePathDescription:
        "بدلاً من عرض كل شيء مرة واحدة، يبدأ Waypoint بتضييق المعلومات إلى المسار الذي يهمك فعلاً.",
      selectedJourney: "المسار المحدد",
      selectedJourneySupport: "هذه الواجهة تساعدك على فهم الصورة بسرعة ثم التعمق فقط عند الحاجة.",
      whatToWatch: "ما الذي يجب متابعته",
      processingFocus: "تركيز المعالجة",
      nextBestStepDescription: "استخدم هذا كنقطة بداية، ثم افتح الصفحة الكاملة لرؤية أوضح حسب المرحلة.",
      openThisJourney: "افتح هذا المسار",
      relevantNow: "المهم الآن",
      relevantNowDescription: "أعلى التحديثات إشارةً لهذه الفئة، منظمة بحيث يمكنك المسح أولاً ثم القراءة بتفصيل إذا لزم الأمر.",
      timingSnapshot: "ملخص التوقيت",
      timingSnapshotDescription: "ملخصات سهلة القراءة تساعدك على معرفة النموذج أو المكتب الذي يستحق المتابعة.",
      typicalFormToWatch: "النموذج المعتاد لمتابعته",
      lastUpdatedPrefix: "آخر تحديث",
      snapshotNote: "أوقات المعالجة الرسمية تختلف حسب تفاصيل كل قضية. Waypoint يلخصها فقط لتسهيل الفهم.",
      noTimingTitle: "لا توجد بطاقات توقيت لهذا المسار حالياً",
      noTimingDescription: "يعتمد هذا المسار حالياً أكثر على تحديثات السياسة والسفر من ملخصات التوقيت حسب النموذج.",
      viewPolicyTracker: "عرض متابعة السياسات",
    },
    common: {
      seeAllUpdates: "عرض كل التحديثات",
      localizationNote: "ملخصات المحتوى ما زالت بالإنجليزية في هذه المعاينة، بينما واجهة Waypoint تتبع لغتك المختارة.",
      fullDashboard: "اللوحة الكاملة",
      comparisonTable: "جدول المقارنة",
      comparisonTableDescription: "مقارنة مباشرة بين التقدير الحالي والتقدير السابق وتاريخ آخر تحديث.",
      office: "المكتب",
      trend: "الاتجاه",
      lastUpdated: "آخر تحديث",
      form: "النموذج",
      category: "الفئة",
      current: "الحالي",
      steady: "مستقر",
      prioritySuffix: "الأولوية",
      published: "تاريخ النشر",
      effective: "تاريخ السريان",
      impactedAudience: "الفئة المتأثرة",
      whatThisMeans: "ماذا يعني هذا",
      viewOfficialSource: "عرض المصدر الرسمي",
      allAudiences: "كل الفئات",
      allSources: "كل المصادر",
      anyUrgency: "أي درجة استعجال",
      anyLabel: "أي تصنيف",
      allForms: "كل النماذج",
      allCategories: "كل الفئات",
      allOffices: "كل المكاتب",
      trendVsPrior: "مقارنة بالفترة السابقة",
      featuredNote: "ملاحظة مهمة",
    },
    urgencyLabels: { High: "مرتفع", Medium: "متوسط", Low: "منخفض" },
    termsGate: {
      eyebrow: "شروط الاستخدام وإخلاء المسؤولية",
      title: "يرجى قراءة هذا بعناية قبل استخدام Waypoint.",
      intro:
        "صُمم Waypoint لمساعدة الناس على فهم معلومات الهجرة العامة بوضوح أكبر وضغط أقل. وهو لأغراض معلوماتية فقط ولا يُعد نصيحة قانونية أو توقعاً لنتيجة أي قضية.",
      doesTitle: "ما الذي يفعله Waypoint",
      doesBody: "يلخص معلومات الهجرة العامة والجداول الزمنية وإشارات السياسات في صيغة أكثر هدوءاً وأسهل قراءة.",
      doesNotTitle: "ما الذي لا يفعله Waypoint",
      doesNotBody: "لا يحل محل المحامي، ولا ينشئ علاقة محامٍ وموكل، ولا يقرر لك الاستراتيجية القانونية.",
      simplifyTitle: "لماذا يهم ذلك",
      simplifyBody: "إجراءات الهجرة قد تكون مرهقة وسريعة التغيّر. Waypoint يساعدك على الفهم، لكنه لا يتخذ قرارات قانونية نيابةً عنك.",
      byContinuing: "بالمتابعة، فأنت توافق على",
      checkbox: "لقد قرأت هذه الشروط وأوافق عليها.",
      reviewAnytime: "يمكنك مراجعة الشروط الكاملة والمنهجية وإخلاء المسؤولية في أي وقت.",
      proceed: "الدخول إلى Waypoint",
    },
    footer: {
      headline: "صُمم لمساعدة الناس على الشعور بقدر أقل من الضياع أثناء متابعة معلومات الهجرة.",
      description: "ينظم Waypoint تحديثات الهجرة العامة للعمال والطلاب والمتقدمين والعائلات في تجربة أوضح وأكثر هدوءاً.",
      explore: "استكشاف",
      sources: "المصادر الرسمية",
    },
  }),
};

export function isSupportedLanguage(value: string | null | undefined): value is AppLanguage {
  return value != null && value in languageMetadata;
}

export function getTranslations(language: AppLanguage) {
  return translations[language];
}

export function getLanguageMetadata(language: AppLanguage) {
  return languageMetadata[language];
}

export function getLocaleForLanguage(language: AppLanguage) {
  return languageMetadata[language].locale;
}
