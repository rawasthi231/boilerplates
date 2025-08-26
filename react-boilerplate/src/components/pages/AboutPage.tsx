import React from 'react';

import { useLanguage } from '@/contexts/LanguageContext';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">
            About
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Production-Ready React Boilerplate
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            A comprehensive React TypeScript boilerplate that follows industry best practices and provides 
            all the tools you need to build modern web applications.
          </p>
        </div>

        <div className="mt-20">
          <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            <div className="relative">
              <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">
                Performance Optimized
              </p>
              <p className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                Built with Vite for fast development and optimized production builds. Includes code splitting, 
                tree shaking, and modern bundling techniques.
              </p>
            </div>

            <div className="relative">
              <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">
                Type Safe
              </p>
              <p className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                Full TypeScript integration with strict configuration. No any usage, comprehensive type definitions, 
                and excellent IDE support.
              </p>
            </div>

            <div className="relative">
              <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">
                Developer Experience
              </p>
              <p className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                ESLint, Prettier, and comprehensive testing setup with Jest and React Testing Library. 
                Hot reloading and excellent debugging tools.
              </p>
            </div>

            <div className="relative">
              <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary-500 text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">
                Production Ready
              </p>
              <p className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                Error boundaries, logging, API service layer, and comprehensive error handling. 
                Ready for deployment with proper environment configuration.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Key Features
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>• TypeScript with strict configuration</li>
              <li>• Tailwind CSS with dark mode support</li>
              <li>• Internationalization (i18n) with multiple languages</li>
              <li>• Theme switching (light/dark/system)</li>
              <li>• React Router for navigation</li>
              <li>• React Hook Form with Yup validation</li>
              <li>• Zustand for state management</li>
              <li>• Centralized API service</li>
              <li>• Error boundaries and logging</li>
              <li>• Comprehensive testing setup</li>
              <li>• ESLint and Prettier configuration</li>
              <li>• Environment variable management</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}; 