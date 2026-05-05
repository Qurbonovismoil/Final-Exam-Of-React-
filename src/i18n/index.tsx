import React, { createContext, useContext, useState } from "react";
import en from "./locales/en";
import tj from "./locales/tj";

type Locale = "en" | "tj";

const locales: Record<Locale, any> = { en, tj };

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (namespace: string, key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "en",
  setLocale: () => {},
  t: (_, key) => key,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem("app-locale");
    return (saved as Locale) || "en";
  });

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("app-locale", newLocale);
  };

  const t = (namespace: string, key: string): string => {
    const ns = locales[locale] as Record<string, Record<string, string>>;
    return ns?.[namespace]?.[key] ?? key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

/** Hook that returns a namespace-scoped translator */
export function useTranslations(namespace: string) {
  const { t } = useI18n();
  return (key: string) => t(namespace, key);
}

export function useLocale() {
  return useI18n().locale;
}
