import type { Metadata } from "next";
import Script from "next/script";

import { LanguageProvider } from "@/app/_components/language-provider";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";
import { TermsGate } from "@/app/_components/terms-gate";
import {
  defaultLanguage,
  getLanguageMetadata,
  languageStorageKey,
} from "@/app/_lib/i18n";
import { siteDescription, siteName } from "@/app/_lib/data";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[var(--canvas)] font-sans text-[var(--ink)]">
        <Script
          id="waypoint-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var storedTheme = window.localStorage.getItem("waypoint-theme");
                  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                  var theme = storedTheme === "dark" || storedTheme === "light"
                    ? storedTheme
                    : (prefersDark ? "dark" : "light");
                  document.documentElement.dataset.theme = theme;
                  document.documentElement.style.colorScheme = theme;
                } catch (error) {}
              })();
            `,
          }}
        />
        <Script
          id="waypoint-language-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var defaultLanguage = "${defaultLanguage}";
                  var storedLanguage = window.localStorage.getItem("${languageStorageKey}");
                  var language = storedLanguage || defaultLanguage;
                  var languageMeta = {
                    "en": { lang: "en", dir: "ltr" },
                    "es": { lang: "es", dir: "ltr" },
                    "zh-Hans": { lang: "zh-Hans", dir: "ltr" },
                    "zh-Hant": { lang: "zh-Hant", dir: "ltr" },
                    "hi": { lang: "hi", dir: "ltr" },
                    "ar": { lang: "ar", dir: "rtl" }
                  };
                  var meta = languageMeta[language] || languageMeta[defaultLanguage];
                  document.documentElement.dataset.language = language;
                  document.documentElement.lang = meta.lang;
                  document.documentElement.dir = meta.dir;
                } catch (error) {}
              })();
            `,
          }}
        />
        <a
          href="#content"
          className="sr-only rounded-full bg-slate-950 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <LanguageProvider>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main id="content" className="relative flex-1 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[28rem]"
                style={{ background: "var(--shell-glow-top)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[22rem] h-[36rem]"
                style={{ background: "var(--shell-glow-mid)" }}
              />
              <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                {children}
              </div>
            </main>
            <SiteFooter />
          </div>
          <TermsGate />
        </LanguageProvider>
      </body>
    </html>
  );
}
