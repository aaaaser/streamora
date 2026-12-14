import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ThemeMode, ThemeStorageAdapter } from '@streamora/types';
import {
  applyThemeToDocument,
  getSystemTheme,
  resolveInitialTheme,
} from './themeInit';
import {
  THEME_STORAGE_KEY,
  browserThemeStorage,
  isThemeMode,
} from './themeStorage';

export interface ThemeContextValue {
  readonly theme: ThemeMode;
  readonly hasExplicitPreference: boolean;
  readonly setTheme: (theme: ThemeMode) => void;
  readonly toggleTheme: () => void;
  readonly resetToSystem: () => void;
}

export interface ThemeProviderProps {
  readonly children: ReactNode;
  readonly storage?: ThemeStorageAdapter;
  readonly storageKey?: string;
  readonly defaultTheme?: ThemeMode;
  readonly respectSystemWhenUnset?: boolean;
  readonly onThemeChange?: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  storage = browserThemeStorage,
  storageKey = THEME_STORAGE_KEY,
  defaultTheme = 'dark',
  respectSystemWhenUnset = true,
  onThemeChange,
}: ThemeProviderProps) {
  const [state, setState] = useState(() =>
    resolveInitialTheme({
      storage,
      defaultTheme,
      respectSystemWhenUnset,
    }),
  );

  useEffect(() => {
    applyThemeToDocument(state.theme);
    onThemeChange?.(state.theme);
  }, [state.theme, onThemeChange]);

  // Listen to OS color scheme changes only when the user has not chosen an explicit preference.
  useEffect(() => {
    if (!respectSystemWhenUnset || state.hasExplicitPreference) {
      return;
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (event: MediaQueryListEvent) => {
      setState((current) => {
        if (current.hasExplicitPreference) {
          return current;
        }
        return {
          theme: event.matches ? 'light' : 'dark',
          hasExplicitPreference: false,
        };
      });
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [respectSystemWhenUnset, state.hasExplicitPreference]);

  // Sync theme across browser tabs or multi-window Tauri webviews sharing localStorage.
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return;
      }
      if (isThemeMode(event.newValue)) {
        setState({
          theme: event.newValue,
          hasExplicitPreference: true,
        });
      } else if (event.newValue === null) {
        setState({
          theme: respectSystemWhenUnset ? getSystemTheme(defaultTheme) : defaultTheme,
          hasExplicitPreference: false,
        });
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, [defaultTheme, respectSystemWhenUnset, storageKey]);

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      storage.setTheme(nextTheme);
      setState({
        theme: nextTheme,
        hasExplicitPreference: true,
      });
    },
    [storage],
  );

  const toggleTheme = useCallback(() => {
    setState((current) => {
      const nextTheme: ThemeMode = current.theme === 'dark' ? 'light' : 'dark';
      storage.setTheme(nextTheme);
      return {
        theme: nextTheme,
        hasExplicitPreference: true,
      };
    });
  }, [storage]);

  const resetToSystem = useCallback(() => {
    storage.clearTheme?.();
    setState({
      theme: respectSystemWhenUnset ? getSystemTheme(defaultTheme) : defaultTheme,
      hasExplicitPreference: false,
    });
  }, [defaultTheme, respectSystemWhenUnset, storage]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: state.theme,
      hasExplicitPreference: state.hasExplicitPreference,
      setTheme,
      toggleTheme,
      resetToSystem,
    }),
    [state.theme, state.hasExplicitPreference, setTheme, toggleTheme, resetToSystem],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return context;
}
