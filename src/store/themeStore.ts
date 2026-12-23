import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'default' | 'white-min' | 'dark-min';

/** Ключ у localStorage. Той самий ключ читає inline-скрипт в index.html — міняти разом. */
export const THEME_STORAGE_KEY = 'omni-theme-storage';

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// Формат у localStorage: { state: { theme }, version: 0 }. Сховище синхронне,
// тож збережена тема відновлюється вже під час створення стору.
export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'default',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: THEME_STORAGE_KEY,
    },
  ),
);

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
}

/**
 * Застосовує збережену тему до <html> і стежить за її змінами.
 * Викликається один раз у src/index.tsx до першого рендеру — на будь-якому маршруті.
 * Повертає функцію відписки.
 */
export function initTheme(): () => void {
  applyTheme(useThemeStore.getState().theme);
  return useThemeStore.subscribe((state, prev) => {
    if (state.theme !== prev.theme) {
      applyTheme(state.theme);
    }
  });
}
