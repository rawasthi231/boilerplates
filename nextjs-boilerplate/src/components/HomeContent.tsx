"use client";

import Image from "next/image";

import React from "react";

import { useTheme } from "@/context/ThemeContext";
import { useI18n } from "@/context/I18nContext";

const i18nText: Record<string, Record<string, string>> = {
  en: {
    welcome: "Welcome to the Next.js Boilerplate!",
    edit: "Get started by editing",
    save: "Save and see your changes instantly.",
    deploy: "Deploy now",
    docs: "Read our docs",
    learn: "Learn",
    examples: "Examples",
    goTo: "Go to nextjs.org →",
    theme: "Theme",
    language: "Language",
    currentTheme: "Current theme",
    currentLanguage: "Current language",
    switchTheme: "Switch Theme",
    switchLanguage: "Switch Language",
  },
  es: {
    welcome: "¡Bienvenido a Next.js Boilerplate!",
    edit: "Comienza editando",
    save: "Guarda y ve tus cambios al instante.",
    deploy: "Desplegar ahora",
    docs: "Leer la documentación",
    learn: "Aprender",
    examples: "Ejemplos",
    goTo: "Ir a nextjs.org →",
    theme: "Tema",
    language: "Idioma",
    currentTheme: "Tema actual",
    currentLanguage: "Idioma actual",
    switchTheme: "Cambiar tema",
    switchLanguage: "Cambiar idioma",
  },
  fr: {
    welcome: "Bienvenue sur Next.js Boilerplate!",
    edit: "Commencez par éditer",
    save: "Enregistrez et voyez vos modifications instantanément.",
    deploy: "Déployer maintenant",
    docs: "Lire la documentation",
    learn: "Apprendre",
    examples: "Exemples",
    goTo: "Aller sur nextjs.org →",
    theme: "Thème",
    language: "Langue",
    currentTheme: "Thème actuel",
    currentLanguage: "Langue actuelle",
    switchTheme: "Changer de thème",
    switchLanguage: "Changer de langue",
  },
};

export default function HomeContent() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, supportedLocales } = useI18n();

  const t = i18nText[locale];

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLocale(e.target.value as typeof locale);
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start w-full max-w-xl">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-between items-center mt-4">
          <div className="flex flex-col items-center gap-2">
            <span className="font-semibold">{t.theme}:</span>
            <span className="text-sm">
              {t.currentTheme}: <b>{theme}</b>
            </span>
            <button
              className="mt-1 px-4 py-1 rounded bg-background border border-foreground hover:bg-foreground hover:text-background transition-colors"
              onClick={toggleTheme}
            >
              {t.switchTheme}
            </button>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="font-semibold">{t.language}:</span>
            <span className="text-sm">
              {t.currentLanguage}: <b>{locale}</b>
            </span>
            <select
              className="mt-1 px-4 py-1 rounded border border-foreground bg-background"
              value={locale}
              onChange={handleLanguageChange}
            >
              {supportedLocales.map((loc) => (
                <option key={loc} value={loc}>
                  {loc.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </main>
    </div>
  );
}
