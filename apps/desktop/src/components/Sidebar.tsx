import type { ComponentType } from 'react';
import { APP_NAME } from '@streamora/shared';
import type { DesktopRoute } from '@streamora/types';
import { Button, Icon, Tooltip, cn } from '@streamora/ui';
import { useLocale } from '../i18n/LocaleContext';
import { BrandMark } from './BrandMark';
import {
  CloseIcon,
  DashboardIcon,
  LayersIcon,
  PaletteIcon,
  PanelLeftIcon,
  PlugIcon,
  SettingsIcon,
} from './Icons';

interface SidebarNavItem {
  readonly id: DesktopRoute;
  readonly label: string;
  readonly icon: ComponentType;
}

export interface SidebarProps {
  readonly activeRoute: DesktopRoute;
  readonly onNavigate: (route: DesktopRoute) => void;
  readonly collapsed: boolean;
  readonly onToggleCollapse: () => void;
  readonly mobileOpen: boolean;
  readonly onCloseMobile: () => void;
}

export function Sidebar({
  activeRoute,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { dictionary } = useLocale();
  const { nav } = dictionary.desktop;

  const navItems: readonly SidebarNavItem[] = [
    { id: 'dashboard', label: nav.dashboard, icon: DashboardIcon },
    { id: 'overlay', label: nav.overlay, icon: LayersIcon },
    { id: 'platforms', label: nav.platforms, icon: PlugIcon },
    { id: 'appearance', label: nav.appearance, icon: PaletteIcon },
    { id: 'settings', label: nav.settings, icon: SettingsIcon },
  ];

  const collapseLabel = collapsed ? nav.expandSidebar : nav.collapseSidebar;

  const handleSelect = (route: DesktopRoute) => {
    onNavigate(route);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen ? (
        <div
          className="desk-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={cn(
          'desk-sidebar',
          collapsed && 'desk-sidebar--collapsed',
          mobileOpen && 'desk-sidebar--mobile-open',
        )}
        aria-label={nav.sidebarLabel}
      >
        <div className="desk-sidebar__top">
          <div className="desk-sidebar__brand">
            <BrandMark />
            {!collapsed ? (
              <span className="desk-sidebar__brand-name">{APP_NAME}</span>
            ) : null}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onCloseMobile}
            aria-label={nav.closeMenu}
            className="desk-sidebar__mobile-close"
          >
            <Icon size="sm">
              <CloseIcon />
            </Icon>
          </Button>
        </div>

        <nav className="desk-sidebar__nav">
          {navItems.map((item) => {
            const NavIcon = item.icon;
            const isActive = activeRoute === item.id;
            const button = (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={cn(
                  'desk-nav-item',
                  isActive && 'desk-nav-item--active',
                )}
              >
                <Icon
                  size="md"
                  tone={isActive ? 'accent' : 'secondary'}
                >
                  <NavIcon />
                </Icon>
                {!collapsed ? (
                  <span className="desk-nav-item__label">{item.label}</span>
                ) : null}
              </button>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.id} content={item.label} placement="right">
                  {button}
                </Tooltip>
              );
            }

            return button;
          })}
        </nav>

        <div className="desk-sidebar__footer">
          <Tooltip content={collapseLabel} placement="right">
            <Button
              variant="ghost"
              size="sm"
              fullWidth={!collapsed}
              onClick={onToggleCollapse}
              aria-label={collapseLabel}
              className="desk-sidebar__collapse-btn"
              leftIcon={
                <Icon size="sm" tone="muted">
                  <PanelLeftIcon />
                </Icon>
              }
            >
              {!collapsed ? collapseLabel : null}
            </Button>
          </Tooltip>
        </div>
      </aside>
    </>
  );
}
