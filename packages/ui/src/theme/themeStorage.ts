import type { ThemeMode, ThemeStorageAdapter } from '@streamora/types';

export const THEME_STORAGE_KEY = 'streamora.theme' as const;

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function createBrowserThemeStorage(
  storageKey: string = THEME_STORAGE_KEY,
): ThemeStorageAdapter {
  return {
    getTheme(): ThemeMode | null {
      if (typeof window === 'undefined') {
        return null;
      }
      try {
        const stored = window.localStorage.getItem(storageKey);
        return isThemeMode(stored) ? stored : null;
      } catch {
        return null;
      }
    },
    setTheme(theme: ThemeMode): void {
      if (typeof window === 'undefined') {
        return;
      }
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    },
    clearTheme(): void {
      if (typeof window === 'undefined') {
        return;
      }
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
    },
  };
}

export const browserThemeStorage: ThemeStorageAdapter = createBrowserThemeStorage();
