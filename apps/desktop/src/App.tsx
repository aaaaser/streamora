import { Suspense, lazy, useEffect, useState } from 'react';
import { APP_NAME } from '@streamora/shared';
import type { DesktopRoute } from '@streamora/types';
import { DesktopLayout } from './components/DesktopLayout';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { DashboardPage } from './pages/DashboardPage';

const OverlayPage = lazy(() =>
  import('./pages/OverlayPage').then((mod) => ({ default: mod.OverlayPage })),
);
const PlatformsPage = lazy(() =>
  import('./pages/PlatformsPage').then((mod) => ({
    default: mod.PlatformsPage,
  })),
);
const AppearancePage = lazy(() =>
  import('./pages/AppearancePage').then((mod) => ({
    default: mod.AppearancePage,
  })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((mod) => ({ default: mod.SettingsPage })),
);

function DesktopShell() {
  const [activeRoute, setActiveRoute] = useState<DesktopRoute>('dashboard');
  const { dictionary } = useLocale();
  const { nav } = dictionary.desktop;

  useEffect(() => {
    const titleMap: Record<DesktopRoute, string> = {
      dashboard: nav.dashboard,
      overlay: nav.overlay,
      platforms: nav.platforms,
      appearance: nav.appearance,
      settings: nav.settings,
    };
    document.title = `${titleMap[activeRoute]} — ${APP_NAME}`;
  }, [activeRoute, nav]);

  const renderPage = () => {
    switch (activeRoute) {
      case 'dashboard':
        return <DashboardPage onNavigate={setActiveRoute} />;
      case 'overlay':
        return <OverlayPage />;
      case 'platforms':
        return <PlatformsPage />;
      case 'appearance':
        return <AppearancePage />;
      case 'settings':
        return <SettingsPage onNavigate={setActiveRoute} />;
    }
  };

  return (
    <DesktopLayout activeRoute={activeRoute} onNavigate={setActiveRoute}>
      <Suspense fallback={null}>{renderPage()}</Suspense>
    </DesktopLayout>
  );
}

export function App() {
  return (
    <LocaleProvider>
      <DesktopShell />
    </LocaleProvider>
  );
}
