import type { ThemeMode, ThemeStorageAdapter } from '@streamora/types';
import { THEME_STORAGE_KEY, browserThemeStorage } from './themeStorage';

export interface ResolveThemeOptions {
  readonly storage?: ThemeStorageAdapter;
  readonly defaultTheme?: ThemeMode;
  readonly respectSystemWhenUnset?: boolean;
}

export interface ResolvedThemeState {
  readonly theme: ThemeMode;
  readonly hasExplicitPreference: boolean;
}

export function getSystemTheme(fallback: ThemeMode = 'dark'): ThemeMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return fallback;
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function resolveInitialTheme(
  options: ResolveThemeOptions = {},
): ResolvedThemeState {
  const {
    storage = browserThemeStorage,
    defaultTheme = 'dark',
    respectSystemWhenUnset = true,
  } = options;

  const storedTheme = storage.getTheme();
  if (storedTheme !== null) {
    return {
      theme: storedTheme,
      hasExplicitPreference: true,
    };
  }

  return {
    theme: respectSystemWhenUnset ? getSystemTheme(defaultTheme) : defaultTheme,
    hasExplicitPreference: false,
  };
}

export function applyThemeToDocument(
  theme: ThemeMode,
  rootElement: HTMLElement | null = typeof document !== 'undefined'
    ? document.documentElement
    : null,
): void {
  if (!rootElement) {
    return;
  }
  rootElement.dataset.theme = theme;
  rootElement.style.colorScheme = theme;
}

/**
 * Generates a minimal synchronous bootstrap script intended for <head>
 * to prevent theme flashing before stylesheets and React mount.
 */
export function getThemeInitScript(
  storageKey: string = THEME_STORAGE_KEY,
  defaultTheme: ThemeMode = 'dark',
): string {
  return `(function(){try{var k=${JSON.stringify(storageKey)};var s=window.localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':${JSON.stringify(defaultTheme)});document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme=${JSON.stringify(defaultTheme)};document.documentElement.style.colorScheme=${JSON.stringify(defaultTheme)};}})();`;
}
