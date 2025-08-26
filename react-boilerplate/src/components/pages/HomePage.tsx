import React from 'react';

import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white dark:bg-gray-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">{t('common.welcome')} to</span>{' '}
                  <span className="block text-primary-600 xl:inline">React Boilerplate</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  A production-ready React TypeScript boilerplate with best practices, internationalization, 
                  theme switching, and comprehensive tooling setup.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Button
                      variant="primary"
                      size="lg"
                      href={ROUTES.REGISTER}
                    >
                      {t('common.register')}
                    </Button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Button
                      variant="outline"
                      size="lg"
                      href={ROUTES.ABOUT}
                    >
                      {t('navigation.about')}
                    </Button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">
              Features
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Everything you need to build modern React applications
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
              TypeScript, Tailwind CSS, Internationalization, Theme switching, and more.
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              {[
                {
                  title: 'TypeScript',
                  description: 'Full TypeScript support with strict configuration and no any usage.',
                  icon: '🔷',
                },
                {
                  title: 'Tailwind CSS',
                  description: 'Utility-first CSS framework with dark mode support and custom components.',
                  icon: '🎨',
                },
                {
                  title: 'Internationalization',
                  description: 'Multi-language support with i18next and easy language switching.',
                  icon: '🌍',
                },
                {
                  title: 'Theme Switching',
                  description: 'Light, dark, and system theme modes with persistent preferences.',
                  icon: '🌙',
                },
                {
                  title: 'Form Handling',
                  description: 'React Hook Form with Yup validation and proper error handling.',
                  icon: '📝',
                },
                {
                  title: 'State Management',
                  description: 'Zustand for global state with persistence and TypeScript support.',
                  icon: '📊',
                },
              ].map((feature) => (
                <div key={feature.title} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">
                    {feature.title}
                  </p>
                  <p className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 