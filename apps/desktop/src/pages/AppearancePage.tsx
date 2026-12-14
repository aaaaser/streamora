import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Input,
  cn,
  useTheme,
} from '@streamora/ui';
import { PageHeader } from '../components/PageHeader';
import { useLocale } from '../i18n/LocaleContext';

export function AppearancePage() {
  const { theme, setTheme, hasExplicitPreference, resetToSystem } = useTheme();
  const { dictionary } = useLocale();
  const { appearance } = dictionary.desktop;

  const isDark = theme === 'dark';
  const isLight = theme === 'light';

  return (
    <div className="desk-page">
      <PageHeader
        title={appearance.title}
        description={appearance.description}
      />

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {appearance.themeHeading}
            </h2>
            <p className="st-text-small desk-card-muted">
              {appearance.themeDescription}
            </p>
          </div>

          {hasExplicitPreference ? (
            <Button variant="ghost" size="sm" onClick={resetToSystem}>
              {appearance.resetToSystemAction}
            </Button>
          ) : (
            <Badge variant="neutral" size="sm">
              {appearance.systemPreferenceActive}
            </Badge>
          )}
        </CardHeader>

        <CardBody>
          <div
            className="desk-grid desk-grid--two"
            role="group"
            aria-label={appearance.themeHeading}
          >
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={isDark}
              className={cn(
                'desk-theme-option',
                isDark && 'desk-theme-option--active',
              )}
            >
              <div
                className="desk-theme-swatch desk-theme-swatch--dark"
                aria-hidden="true"
              >
                <div className="desk-theme-swatch__sidebar">
                  <span className="desk-theme-swatch__dot" />
                  <span className="desk-theme-swatch__line desk-theme-swatch__line--accent" />
                  <span className="desk-theme-swatch__line" />
                  <span className="desk-theme-swatch__line" />
                </div>
                <div className="desk-theme-swatch__main">
                  <div className="desk-theme-swatch__bar" />
                  <div className="desk-theme-swatch__cards">
                    <span className="desk-theme-swatch__card" />
                    <span className="desk-theme-swatch__card" />
                  </div>
                </div>
              </div>

              <div className="desk-theme-option__meta">
                <div className="desk-theme-option__row">
                  <span className="st-text-label desk-card-title">
                    {appearance.darkTitle}
                  </span>
                  {isDark ? (
                    <Badge variant="primary" size="sm">
                      {appearance.activeBadge}
                    </Badge>
                  ) : (
                    <span className="st-text-small desk-card-muted">
                      {appearance.selectAction}
                    </span>
                  )}
                </div>
                <p className="st-text-small desk-card-muted">
                  {appearance.darkDescription}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={isLight}
              className={cn(
                'desk-theme-option',
                isLight && 'desk-theme-option--active',
              )}
            >
              <div
                className="desk-theme-swatch desk-theme-swatch--light"
                aria-hidden="true"
              >
                <div className="desk-theme-swatch__sidebar">
                  <span className="desk-theme-swatch__dot" />
                  <span className="desk-theme-swatch__line desk-theme-swatch__line--accent" />
                  <span className="desk-theme-swatch__line" />
                  <span className="desk-theme-swatch__line" />
                </div>
                <div className="desk-theme-swatch__main">
                  <div className="desk-theme-swatch__bar" />
                  <div className="desk-theme-swatch__cards">
                    <span className="desk-theme-swatch__card" />
                    <span className="desk-theme-swatch__card" />
                  </div>
                </div>
              </div>

              <div className="desk-theme-option__meta">
                <div className="desk-theme-option__row">
                  <span className="st-text-label desk-card-title">
                    {appearance.lightTitle}
                  </span>
                  {isLight ? (
                    <Badge variant="primary" size="sm">
                      {appearance.activeBadge}
                    </Badge>
                  ) : (
                    <span className="st-text-small desk-card-muted">
                      {appearance.selectAction}
                    </span>
                  )}
                </div>
                <p className="st-text-small desk-card-muted">
                  {appearance.lightDescription}
                </p>
              </div>
            </button>
          </div>
        </CardBody>
      </Card>

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {appearance.previewHeading}
            </h2>
            <p className="st-text-small desk-card-muted">
              {appearance.previewDescription}
            </p>
          </div>
        </CardHeader>

        <Divider />

        <CardBody>
          <div className="desk-theme-preview">
            <div className="desk-theme-preview__header">
              <div>
                <h3 className="st-text-label desk-card-title">
                  {appearance.previewSampleTitle}
                </h3>
                <p className="st-text-small desk-card-muted">
                  {appearance.previewSampleText}
                </p>
              </div>
              <Badge variant="secondary">{appearance.previewSampleBadge}</Badge>
            </div>

            <div className="desk-theme-preview__controls">
              <Input
                label={appearance.previewInputLabel}
                placeholder={appearance.previewInputPlaceholder}
                readOnly
                fullWidth
              />
              <div className="desk-theme-preview__buttons">
                <Button variant="primary" size="sm" type="button">
                  {appearance.previewPrimaryButton}
                </Button>
                <Button variant="secondary" size="sm" type="button">
                  {appearance.previewSecondaryButton}
                </Button>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
