import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Icon,
  type BadgeVariant,
} from '@streamora/ui';
import { useBackendRuntime } from '../hooks/useBackendRuntime';
import { useLocale } from '../i18n/LocaleContext';
import { AlertCircleIcon, InfoIcon, RefreshIcon } from './Icons';

function formatOsName(os: string): string {
  switch (os.toLowerCase()) {
    case 'windows':
      return 'Windows';
    case 'macos':
      return 'macOS';
    case 'linux':
      return 'Linux';
    default:
      return os;
  }
}

export function BackendStatusCard() {
  const { state, refresh } = useBackendRuntime();
  const { dictionary } = useLocale();
  const { backend } = dictionary.desktop.dashboard;

  const resolveBadge = (): { readonly label: string; readonly variant: BadgeVariant } => {
    switch (state.status) {
      case 'loading':
        return { label: backend.badgeLoading, variant: 'neutral' };
      case 'browser-mode':
        return { label: backend.badgeBrowserMode, variant: 'secondary' };
      case 'error':
        return { label: backend.badgeError, variant: 'error' };
      case 'ready': {
        const isReady = state.runtimeStatus.ok && state.runtimeStatus.ready;
        return isReady
          ? { label: backend.badgeReady, variant: 'success' }
          : { label: backend.badgeNotReady, variant: 'warning' };
      }
    }
  };

  const badge = resolveBadge();
  const isLoading = state.status === 'loading';
  const showHeaderRefresh = state.status === 'ready' || state.status === 'loading';

  return (
    <Card padding="lg" aria-busy={isLoading || undefined}>
      <CardHeader>
        <div className="desk-card-header-copy">
          <h2 className="st-text-h3 desk-card-title">{backend.title}</h2>
          <p className="st-text-small desk-card-muted">{backend.subtitle}</p>
        </div>

        <div className="desk-backend-header-actions">
          <Badge variant={badge.variant}>{badge.label}</Badge>
          {showHeaderRefresh ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={refresh}
              disabled={isLoading}
              leftIcon={
                <Icon size="sm">
                  <RefreshIcon />
                </Icon>
              }
            >
              {backend.refreshAction}
            </Button>
          ) : null}
        </div>
      </CardHeader>

      <Divider />

      <CardBody>
        {state.status === 'loading' ? (
          <div className="desk-backend-loading" role="status" aria-live="polite">
            <p className="st-text-small desk-card-muted">
              {backend.loadingMessage}
            </p>
            <div className="desk-backend-grid" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((index) => (
                <div key={index} className="desk-backend-item">
                  <span className="desk-skeleton desk-skeleton--label" />
                  <span className="desk-skeleton desk-skeleton--value" />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {state.status === 'ready' ? (
          <div className="desk-backend-ready">
            <p className="st-text-body desk-card-text">
              {state.runtimeStatus.ok && state.runtimeStatus.ready
                ? backend.readyDescription
                : backend.notReadyDescription}
            </p>

            <dl className="desk-backend-grid">
              <div className="desk-backend-item">
                <dt className="st-text-small desk-card-muted">
                  {backend.appNameLabel}
                </dt>
                <dd className="st-text-label desk-card-title">
                  {state.appInfo.name}
                </dd>
              </div>

              <div className="desk-backend-item">
                <dt className="st-text-small desk-card-muted">
                  {backend.appVersionLabel}
                </dt>
                <dd className="st-text-label desk-card-title desk-tabular-num">
                  {state.appInfo.version}
                </dd>
              </div>

              <div className="desk-backend-item">
                <dt className="st-text-small desk-card-muted">
                  {backend.osLabel}
                </dt>
                <dd className="st-text-label desk-card-title">
                  {formatOsName(state.appInfo.os)}
                </dd>
              </div>

              <div className="desk-backend-item">
                <dt className="st-text-small desk-card-muted">
                  {backend.archLabel}
                </dt>
                <dd className="st-text-label desk-card-title desk-mono">
                  {state.appInfo.arch}
                </dd>
              </div>

              <div className="desk-backend-item">
                <dt className="st-text-small desk-card-muted">
                  {backend.readinessLabel}
                </dt>
                <dd className="desk-backend-item__badge">
                  <Badge
                    variant={
                      state.runtimeStatus.ok && state.runtimeStatus.ready
                        ? 'success'
                        : 'warning'
                    }
                    size="sm"
                  >
                    {state.runtimeStatus.ok && state.runtimeStatus.ready
                      ? backend.readinessReady
                      : backend.readinessNotReady}
                  </Badge>
                </dd>
              </div>
            </dl>
          </div>
        ) : null}

        {state.status === 'error' ? (
          <div className="desk-backend-callout desk-backend-callout--error" role="alert">
            <div className="desk-backend-callout__icon">
              <Icon size="md" tone="error">
                <AlertCircleIcon />
              </Icon>
            </div>
            <div className="desk-backend-callout__content">
              <h3 className="st-text-label desk-card-title">
                {backend.errorTitle}
              </h3>
              <p className="st-text-small desk-card-text">
                {backend.errorDescription}
              </p>
              <p className="st-text-small desk-backend-error-detail desk-mono">
                {`${state.error.code}: ${state.error.message}`}
              </p>
              <div className="desk-backend-callout__actions">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={refresh}
                  leftIcon={
                    <Icon size="sm">
                      <RefreshIcon />
                    </Icon>
                  }
                >
                  {backend.retryAction}
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        {state.status === 'browser-mode' ? (
          <div className="desk-backend-callout desk-backend-callout--info">
            <div className="desk-backend-callout__icon">
              <Icon size="md" tone="accent">
                <InfoIcon />
              </Icon>
            </div>
            <div className="desk-backend-callout__content">
              <h3 className="st-text-label desk-card-title">
                {backend.browserModeTitle}
              </h3>
              <p className="st-text-small desk-card-text">
                {backend.browserModeDescription}
              </p>
              <p className="st-text-small desk-card-muted">
                {backend.browserModeHint}
              </p>
            </div>
          </div>
        ) : null}
      </CardBody>

      {state.status === 'ready' ? (
        <CardFooter>
          <span className="st-text-small desk-card-muted">
            {`${backend.environmentLabel}: Tauri ${state.appInfo.environment.tauriVersion} · ${state.appInfo.environment.buildProfile}`}
          </span>
        </CardFooter>
      ) : null}
    </Card>
  );
}
