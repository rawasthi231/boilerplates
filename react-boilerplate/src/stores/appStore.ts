import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { User, AppState } from '@/types';
import { logger } from '@/utils/logger';

interface AppStore extends AppState {
  // Actions
  setUser: (user: User | null) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setLanguage: (language: 'en' | 'es' | 'fr') => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  logout: () => void;
  reset: () => void;
}

const initialState: AppState = {
  user: null,
  theme: 'system',
  language: 'en',
  isLoading: false,
  error: null,
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setUser: (user: User | null) => {
        logger.info('Setting user in store', { userId: user?.id });
        set({ user });
      },

      setTheme: (theme: 'light' | 'dark' | 'system') => {
        logger.info('Setting theme in store', { theme });
        set({ theme });
      },

      setLanguage: (language: 'en' | 'es' | 'fr') => {
        logger.info('Setting language in store', { language });
        set({ language });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | null) => {
        logger.error('Setting error in store', { error });
        set({ error });
      },

      clearError: () => {
        set({ error: null });
      },

      logout: () => {
        logger.info('Logging out user');
        set({
          user: null,
          error: null,
        });
        // Clear localStorage items
        localStorage.removeItem('user-token');
        localStorage.removeItem('user-data');
      },

      reset: () => {
        logger.info('Resetting app store');
        set(initialState);
      },
    }),
    {
      name: 'app-store',
      partialize: (state) => ({
        user: state.user,
        theme: state.theme,
        language: state.language,
      }),
    }
  )
);

// Selectors for better performance
export const useUser = () => useAppStore((state) => state.user);
export const useTheme = () => useAppStore((state) => state.theme);
export const useLanguage = () => useAppStore((state) => state.language);
export const useIsLoading = () => useAppStore((state) => state.isLoading);
export const useError = () => useAppStore((state) => state.error);

// Actions
export const useAppActions = () => useAppStore((state) => ({
  setUser: state.setUser,
  setTheme: state.setTheme,
  setLanguage: state.setLanguage,
  setLoading: state.setLoading,
  setError: state.setError,
  clearError: state.clearError,
  logout: state.logout,
  reset: state.reset,
})); 