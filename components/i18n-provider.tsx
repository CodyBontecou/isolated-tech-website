"use client";

import { createContext, useContext, useMemo } from "react";
import { createTranslator, SOURCE_LOCALE, type Translator } from "@/lib/i18n";

const I18nContext = createContext<Translator>(createTranslator(SOURCE_LOCALE));

export function I18nProvider({
  locale,
  children,
}: {
  locale: string;
  children: React.ReactNode;
}) {
  const t = useMemo(() => createTranslator(locale), [locale]);
  return <I18nContext.Provider value={t}>{children}</I18nContext.Provider>;
}

export function useT(): Translator {
  return useContext(I18nContext);
}
