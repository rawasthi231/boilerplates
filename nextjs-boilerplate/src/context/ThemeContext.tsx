'use client';
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { THEME_STORAGE_KEY } from '@/constants/config';

type Theme = 'light' | 'dark';

interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && localStorage.getItem(THEME_STORAGE_KEY)) as Theme | null;
    if (stored) setThemeState(stored);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setThemeState('dark');
  }, []);

  useEffect(() => {
    // Set theme class on <body> for Next.js App Router compatibility
    if (typeof window !== 'undefined') {
      const body = document.body;
      body.classList.remove('light', 'dark');
      body.classList.add(theme);
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme]);

  // Fallback: ensure hydration edge cases are handled
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const observer = new MutationObserver(() => {
        document.body.classList.add(theme);
      });
      observer.observe(document.body, { attributes: true });
      return () => observer.disconnect();
    }
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
