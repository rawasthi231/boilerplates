'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/constants/config';

type Locale = typeof SUPPORTED_LOCALES[number];

interface I18nContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  supportedLocales: string[];
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE as Locale);
  return (
    <I18nContext.Provider value={{ locale, setLocale, supportedLocales: SUPPORTED_LOCALES }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
