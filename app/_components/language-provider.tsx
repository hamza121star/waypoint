"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  defaultLanguage,
  getLanguageMetadata,
  getLocaleForLanguage,
  getTranslations,
  isSupportedLanguage,
  languageStorageKey,
  type PageIntroKey,
} from "@/app/_lib/i18n";
import type { AppLanguage } from "@/app/_lib/types";

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  copy: ReturnType<typeof getTranslations>;
  locale: string;
  isRtl: boolean;
  pageIntro: Record<PageIntroKey, { eyebrow: string; title: string; description: string }>;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): AppLanguage {
  if (typeof document === "undefined") {
    return defaultLanguage;
  }

  const candidate = document.documentElement.dataset.language;
  return isSupportedLanguage(candidate) ? candidate : defaultLanguage;
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<AppLanguage>(getInitialLanguage);

  useEffect(() => {
    const metadata = getLanguageMetadata(language);
    document.documentElement.dataset.language = language;
    document.documentElement.lang = metadata.htmlLang;
    document.documentElement.dir = metadata.dir;
    window.localStorage.setItem(languageStorageKey, language);
  }, [language]);

  const value = useMemo(() => {
    const metadata = getLanguageMetadata(language);
    const copy = getTranslations(language);

    return {
      language,
      setLanguage,
      copy,
      locale: getLocaleForLanguage(language),
      isRtl: metadata.dir === "rtl",
      pageIntro: copy.pageIntro,
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider.");
  }

  return context;
}
