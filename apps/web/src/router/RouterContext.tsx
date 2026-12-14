import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface RouterContextValue {
  readonly pathname: string;
  readonly hash: string;
  readonly navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') {
    return '/';
  }
  const withoutTrailing = rawPath.replace(/\/+$/, '');
  return withoutTrailing.startsWith('/') ? withoutTrailing : `/${withoutTrailing}`;
}

function getLocationState(): { pathname: string; hash: string } {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '' };
  }
  return {
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  };
}

function scrollToTarget(hash: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (hash) {
    const id = hash.startsWith('#') ? hash.slice(1) : hash;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: 'start' });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children }: { readonly children: ReactNode }) {
  const [location, setLocation] = useState(getLocationState);

  useEffect(() => {
    const handlePopState = () => {
      const next = getLocationState();
      setLocation(next);
      window.requestAnimationFrame(() => scrollToTarget(next.hash));
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') {
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePathname(url.pathname);
    const nextHash = url.hash;
    const nextUrl = `${nextPathname}${url.search}${nextHash}`;

    const currentFull = `${normalizePathname(window.location.pathname)}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentFull) {
      window.history.pushState(null, '', nextUrl);
    }

    setLocation({ pathname: nextPathname, hash: nextHash });
    window.requestAnimationFrame(() => scrollToTarget(nextHash));
  }, []);

  const value = useMemo<RouterContextValue>(
    () => ({
      pathname: location.pathname,
      hash: location.hash,
      navigate,
    }),
    [location.pathname, location.hash, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider.');
  }
  return context;
}
