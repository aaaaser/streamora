import { useEffect, useState, type ReactNode } from 'react';
import type { DesktopRoute } from '@streamora/types';
import { AppHeader } from './AppHeader';
import { Sidebar } from './Sidebar';

export interface DesktopLayoutProps {
  readonly activeRoute: DesktopRoute;
  readonly onNavigate: (route: DesktopRoute) => void;
  readonly children: ReactNode;
}

export function DesktopLayout({
  activeRoute,
  onNavigate,
  children,
}: DesktopLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="desk-shell">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={onNavigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((value) => !value)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="desk-workspace">
        <AppHeader
          activeRoute={activeRoute}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="desk-content">
          <div className="desk-content__inner">{children}</div>
        </main>
      </div>
    </div>
  );
}
