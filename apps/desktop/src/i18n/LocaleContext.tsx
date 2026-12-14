import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LOCALE,
  getDictionary,
  type SupportedLocale,
  type TranslationDictionary,
} from '@streamora/i18n';

const LOCALE_STORAGE_KEY = 'streamora.locale';

function isSupportedLocale(value: unknown): value is SupportedLocale {
  return value === 'id' || value === 'en';
}

function resolveInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE;
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isSupportedLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore restricted storage access.
  }
  return DEFAULT_LOCALE;
}

export interface DesktopLocaleContextValue {
  readonly locale: SupportedLocale;
  readonly setLocale: (locale: SupportedLocale) => void;
  readonly dictionary: TranslationDictionary;
}

const DesktopLocaleContext = createContext<DesktopLocaleContextValue | null>(
  null,
);

export function LocaleProvider({ children }: { readonly children: ReactNode }) {
  const [locale, setLocaleState] =
    useState<SupportedLocale>(resolveInitialLocale);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((nextLocale: SupportedLocale) => {
    setLocaleState(nextLocale);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      } catch {
        // Ignore storage write errors.
      }
    }
  }, []);

  const value = useMemo<DesktopLocaleContextValue>(
    () => ({
      locale,
      setLocale,
      dictionary: getDictionary(locale),
    }),
    [locale, setLocale],
  );

  return (
    <DesktopLocaleContext.Provider value={value}>
      {children}
    </DesktopLocaleContext.Provider>
  );
}

export function useLocale(): DesktopLocaleContextValue {
  const context = useContext(DesktopLocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider.');
  }
  return context;
}
