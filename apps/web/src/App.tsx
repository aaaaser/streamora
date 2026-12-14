import { Suspense, lazy } from 'react';
import { SiteLayout } from './components/SiteLayout';
import { LocaleProvider } from './i18n/LocaleContext';
import { HomePage } from './pages/HomePage';
import { RouterProvider, useRouter } from './router/RouterContext';

const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((module) => ({
    default: module.FeaturesPage,
  })),
);
const DocsPage = lazy(() =>
  import('./pages/DocsPage').then((module) => ({
    default: module.DocsPage,
  })),
);
const DownloadPage = lazy(() =>
  import('./pages/DownloadPage').then((module) => ({
    default: module.DownloadPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  })),
);

function RouteView() {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/features':
      return <FeaturesPage />;
    case '/docs':
      return <DocsPage />;
    case '/download':
      return <DownloadPage />;
    default:
      return <NotFoundPage />;
  }
}

export function App() {
  return (
    <LocaleProvider>
      <RouterProvider>
        <SiteLayout>
          <Suspense fallback={null}>
            <RouteView />
          </Suspense>
        </SiteLayout>
      </RouterProvider>
    </LocaleProvider>
  );
}
