import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { getLanguage, setLanguage } from '@/utils';
import { APP_CONFIG } from '@/constants';
import type { Language } from '@/types';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  supportedLanguages: Language[];
  t: (key: string, options?: Record<string, unknown>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getLanguage);
  const { t, i18n } = useTranslation();

  const handleSetLanguage = (newLanguage: Language): void => {
    setLanguageState(newLanguage);
    setLanguage(newLanguage);
    i18n.changeLanguage(newLanguage);
    
    // Update document language attribute
    document.documentElement.lang = newLanguage;
  };

  useEffect(() => {
    // Set initial language
    const savedLanguage = getLanguage();
    if (savedLanguage && APP_CONFIG.SUPPORTED_LOCALES.includes(savedLanguage)) {
      handleSetLanguage(savedLanguage);
    } else {
      handleSetLanguage(APP_CONFIG.DEFAULT_LOCALE as Language);
    }
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    supportedLanguages: APP_CONFIG.SUPPORTED_LOCALES as Language[],
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}; 