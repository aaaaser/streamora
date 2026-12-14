import { APP_NAME, GITHUB_REPO_URL } from '@streamora/shared';
import type { DesktopRoute } from '@streamora/types';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Icon,
  Select,
  useTheme,
} from '@streamora/ui';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useLocale } from '../i18n/LocaleContext';
import { desktopRuntimeBridge } from '../runtime/desktopBridge';

export interface SettingsPageProps {
  readonly onNavigate: (route: DesktopRoute) => void;
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  const { theme } = useTheme();
  const { locale, setLocale, dictionary } = useLocale();
  const { settings } = dictionary.desktop;
  const { ui } = dictionary;

  const isTauri = desktopRuntimeBridge.isTauriRuntime();
  const runtimeLabel = isTauri
    ? settings.generalRuntimeTauri
    : settings.generalRuntimeBrowser;

  const currentThemeLabel =
    theme === 'dark' ? ui.theme.dark : ui.theme.light;

  return (
    <div className="desk-page desk-page--narrow">
      <PageHeader
        title={settings.title}
        description={settings.description}
      />

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {settings.generalTitle}
            </h2>
            <p className="st-text-small desk-card-muted">
              {settings.generalDescription}
            </p>
          </div>
        </CardHeader>
        <Divider />
        <CardBody>
          <dl className="desk-kv-list">
            <div className="desk-kv-row">
              <dt className="st-text-small desk-card-muted">
                {settings.generalTargetLabel}
              </dt>
              <dd className="st-text-label desk-card-title">
                {settings.generalTargetValue}
              </dd>
            </div>
            <div className="desk-kv-row">
              <dt className="st-text-small desk-card-muted">
                {settings.generalRuntimeLabel}
              </dt>
              <dd className="st-text-label desk-card-title">{runtimeLabel}</dd>
            </div>
          </dl>
        </CardBody>
      </Card>

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {settings.languageTitle}
            </h2>
            <p className="st-text-small desk-card-muted">
              {settings.languageDescription}
            </p>
          </div>
        </CardHeader>
        <Divider />
        <CardBody>
          <div className="desk-settings-control">
            <Select
              label={settings.languageSelectLabel}
              value={locale}
              onChange={(event) => {
                const value = event.target.value;
                if (value === 'id' || value === 'en') {
                  setLocale(value);
                }
              }}
              options={[
                { value: 'id', label: settings.languageOptionId },
                { value: 'en', label: settings.languageOptionEn },
              ]}
            />
          </div>
        </CardBody>
      </Card>

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {settings.appearanceShortcutTitle}
            </h2>
            <p className="st-text-small desk-card-muted">
              {settings.appearanceShortcutDescription}
            </p>
          </div>
        </CardHeader>
        <Divider />
        <CardBody>
          <div className="desk-settings-row">
            <div className="desk-settings-row__info">
              <span className="st-text-small desk-card-muted">
                {settings.appearanceShortcutCurrentLabel}
              </span>
              <span className="st-text-label desk-card-title">
                {currentThemeLabel}
              </span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigate('appearance')}
              rightIcon={
                <Icon size="sm">
                  <ArrowRightIcon />
                </Icon>
              }
            >
              {settings.appearanceShortcutAction}
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card padding="lg">
        <CardHeader>
          <div className="desk-card-header-copy">
            <h2 className="st-text-h3 desk-card-title">
              {settings.appInfoTitle}
            </h2>
            <p className="st-text-small desk-card-muted">
              {settings.appInfoDescription}
            </p>
          </div>
        </CardHeader>
        <Divider />
        <CardBody>
          <dl className="desk-kv-list">
            <div className="desk-kv-row">
              <dt className="st-text-small desk-card-muted">
                {settings.appNameLabel}
              </dt>
              <dd className="st-text-label desk-card-title">{APP_NAME}</dd>
            </div>
            <div className="desk-kv-row">
              <dt className="st-text-small desk-card-muted">
                {settings.versionLabel}
              </dt>
              <dd className="st-text-small desk-card-muted">
                {settings.versionPlaceholder}
              </dd>
            </div>
            <div className="desk-kv-row">
              <dt className="st-text-small desk-card-muted">
                {settings.repositoryLabel}
              </dt>
              <dd>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="desk-external-link st-text-label"
                >
                  <span>{settings.repositoryLinkText}</span>
                  <Icon size="sm">
                    <ExternalLinkIcon />
                  </Icon>
                </a>
              </dd>
            </div>
          </dl>
        </CardBody>
      </Card>
    </div>
  );
}
