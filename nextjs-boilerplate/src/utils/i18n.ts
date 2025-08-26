import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from '@/constants/config';

export function getDefaultLocale() {
  return DEFAULT_LOCALE;
}

export function getSupportedLocales() {
  return SUPPORTED_LOCALES;
}

export function isLocaleSupported(locale: string) {
  return SUPPORTED_LOCALES.includes(locale);
}
