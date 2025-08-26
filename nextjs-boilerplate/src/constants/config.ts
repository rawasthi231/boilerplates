export const APP_NAME = 'Next.js Boilerplate';
export const DEFAULT_LOCALE = 'en';
export const SUPPORTED_LOCALES = ['en', 'es', 'fr'];
export const THEME_STORAGE_KEY = 'theme-preference';

export const SEO_DEFAULT = {
  title: APP_NAME,
  description: 'Production-ready Next.js boilerplate with TypeScript, Tailwind, i18n, SEO, and more.',
  canonical: 'https://yourdomain.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourdomain.com',
    site_name: APP_NAME,
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: APP_NAME,
      },
    ],
  },
};
