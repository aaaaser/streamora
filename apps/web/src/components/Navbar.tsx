import { useEffect, useState } from 'react';
import { APP_NAME } from '@streamora/shared';
import { Button, Icon, Tooltip, cn, useTheme } from '@streamora/ui';
import { useLocale } from '../i18n/LocaleContext';
import { Link } from '../router/Link';
import { useRouter } from '../router/RouterContext';
import { BrandMark } from './BrandMark';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

interface NavItem {
  readonly path: string;
  readonly label: string;
}

export function Navbar() {
  const { pathname } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, dictionary } = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: readonly NavItem[] = [
    { path: '/', label: dictionary.web.nav.home },
    { path: '/features', label: dictionary.web.nav.features },
    { path: '/docs', label: dictionary.web.nav.docs },
    { path: '/download', label: dictionary.web.nav.download },
  ];

  const themeActionLabel =
    theme === 'dark'
      ? dictionary.ui.theme.switchToLight
      : dictionary.ui.theme.switchToDark;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
    <header className="web-header">
      <div className="web-container web-header__inner">
        <Link to="/" className="web-brand" aria-label={APP_NAME}>
          <BrandMark />
          <span className="web-brand__name">{APP_NAME}</span>
        </Link>

        <nav
          className="web-nav"
          aria-label={dictionary.web.nav.primaryNavigationLabel}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'web-nav__link',
                  isActive && 'web-nav__link--active',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="web-header__controls">
          <div
            className="web-lang-switch"
            role="group"
            aria-label={dictionary.web.nav.languageLabel}
          >
            <button
              type="button"
              onClick={() => setLocale('id')}
              aria-pressed={locale === 'id'}
              aria-label={dictionary.web.nav.switchToId}
              className={cn(
                'web-lang-switch__btn',
                locale === 'id' && 'web-lang-switch__btn--active',
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              aria-label={dictionary.web.nav.switchToEn}
              className={cn(
                'web-lang-switch__btn',
                locale === 'en' && 'web-lang-switch__btn--active',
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
              className="web-icon-button"
            >
              <Icon size="md">
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </Icon>
            </Button>
          </Tooltip>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="web-mobile-menu"
            aria-label={
              mobileMenuOpen
                ? dictionary.web.nav.mobileMenuClose
                : dictionary.web.nav.mobileMenuOpen
            }
            className="web-mobile-toggle"
          >
            <Icon size="md">
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </Icon>
          </Button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div id="web-mobile-menu" className="web-mobile-drawer">
          <div className="web-container web-mobile-drawer__inner">
            <nav
              className="web-mobile-nav"
              aria-label={dictionary.web.nav.primaryNavigationLabel}
            >
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'web-mobile-nav__link',
                      isActive && 'web-mobile-nav__link--active',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
