import type { DesktopRoute } from '@streamora/types';
import { Badge, Button, Icon, Tooltip, cn, useTheme } from '@streamora/ui';
import { useLocale } from '../i18n/LocaleContext';
import { desktopRuntimeBridge } from '../runtime/desktopBridge';
import { MenuIcon, MoonIcon, SunIcon } from './Icons';

export interface AppHeaderProps {
  readonly activeRoute: DesktopRoute;
  readonly onOpenMobileMenu: () => void;
}

export function AppHeader({ activeRoute, onOpenMobileMenu }: AppHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, dictionary } = useLocale();
  const { desktop, ui } = dictionary;

  const isTauriRuntime = desktopRuntimeBridge.isTauriRuntime();
  const runtimeBadgeLabel = isTauriRuntime
    ? desktop.header.statusDesktopRuntime
    : desktop.header.statusBrowserMode;

  const routeTitleMap: Record<DesktopRoute, string> = {
    dashboard: desktop.nav.dashboard,
    overlay: desktop.nav.overlay,
    platforms: desktop.nav.platforms,
    appearance: desktop.nav.appearance,
    settings: desktop.nav.settings,
  };

  const themeActionLabel =
    theme === 'dark' ? ui.theme.switchToLight : ui.theme.switchToDark;

  return (
    <header className="desk-header">
      <div className="desk-header__left">
        <Button
          variant="ghost"
          size="sm"
          onClick={onOpenMobileMenu}
          aria-label={desktop.nav.openMenu}
          className="desk-header__menu-btn"
        >
          <Icon size="md">
            <MenuIcon />
          </Icon>
        </Button>

        <span className="desk-header__context st-text-label">
          {routeTitleMap[activeRoute]}
        </span>
      </div>

      <div className="desk-header__right">
        <Badge
          variant={isTauriRuntime ? 'primary' : 'secondary'}
          size="sm"
          aria-label={`${desktop.header.statusLabel}: ${runtimeBadgeLabel}`}
        >
          {runtimeBadgeLabel}
        </Badge>

        <div
          className="desk-lang-switch"
          role="group"
          aria-label={desktop.header.languageLabel}
        >
          <button
            type="button"
            onClick={() => setLocale('id')}
            aria-pressed={locale === 'id'}
            aria-label={desktop.header.switchToId}
            className={cn(
              'desk-lang-switch__btn',
              locale === 'id' && 'desk-lang-switch__btn--active',
            )}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            aria-pressed={locale === 'en'}
            aria-label={desktop.header.switchToEn}
            className={cn(
              'desk-lang-switch__btn',
              locale === 'en' && 'desk-lang-switch__btn--active',
            )}
          >
            EN
          </button>
        </div>

        <Tooltip content={themeActionLabel} placement="bottom">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label={themeActionLabel}
            className="desk-icon-btn"
          >
            <Icon size="md">
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </Icon>
          </Button>
        </Tooltip>
      </div>
    </header>
  );
}
