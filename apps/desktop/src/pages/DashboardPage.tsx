import type { DesktopRoute } from '@streamora/types';
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Icon,
} from '@streamora/ui';
import {
  ActivityIcon,
  ArrowRightIcon,
  LayersIcon,
  PaletteIcon,
  PlugIcon,
  SettingsIcon,
} from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useLocale } from '../i18n/LocaleContext';
import { ObsIcon, TikTokIcon } from '../platforms';

export interface DashboardPageProps {
  readonly onNavigate: (route: DesktopRoute) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { dictionary } = useLocale();
  const { dashboard, status } = dictionary.desktop;

  const quickActions: readonly {
    readonly route: DesktopRoute;
    readonly label: string;
    readonly icon: typeof LayersIcon;
  }[] = [
    { route: 'overlay', label: dashboard.quickActionOverlay, icon: LayersIcon },
    { route: 'platforms', label: dashboard.quickActionPlatforms, icon: PlugIcon },
    { route: 'appearance', label: dashboard.quickActionAppearance, icon: PaletteIcon },
    { route: 'settings', label: dashboard.quickActionSettings, icon: SettingsIcon },
  ];

  return (
    <div className="desk-page">
      <PageHeader
        title={dashboard.title}
        description={dashboard.description}
      />

      <section className="desk-grid desk-grid--hero" aria-label={dashboard.welcomeTitle}>
        <Card padding="lg">
          <CardHeader>
            <h2 className="st-text-h3 desk-card-title">{dashboard.welcomeTitle}</h2>
          </CardHeader>
          <CardBody>
            <p className="st-text-body desk-card-text">{dashboard.welcomeBody}</p>
          </CardBody>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <h2 className="st-text-h3 desk-card-title">{dashboard.appStatusTitle}</h2>
            <Badge variant="primary">{dashboard.appStatusBadge}</Badge>
          </CardHeader>
          <CardBody>
            <p className="st-text-body desk-card-text">
              {dashboard.appStatusDescription}
            </p>
          </CardBody>
        </Card>
      </section>

      <section className="desk-section" aria-labelledby="desk-platform-status-heading">
        <div className="desk-section__header">
          <h2 id="desk-platform-status-heading" className="st-text-h2 desk-section__title">
            {dashboard.platformStatusHeading}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('platforms')}
            rightIcon={
              <Icon size="sm">
                <ArrowRightIcon />
              </Icon>
            }
          >
            {dashboard.managePlatformsAction}
          </Button>
        </div>

        <div className="desk-grid desk-grid--two">
          <Card padding="lg">
            <CardHeader>
              <div className="desk-platform-mini">
                <div className="desk-platform-card__icon">
                  <ObsIcon />
                </div>
                <h3 className="st-text-h3 desk-card-title">{dashboard.obsCardTitle}</h3>
              </div>
              <Badge variant="neutral">{status.notConfigured}</Badge>
            </CardHeader>
            <CardBody>
              <p className="st-text-body desk-card-text">
                {dashboard.obsCardDescription}
              </p>
            </CardBody>
          </Card>

          <Card padding="lg">
            <CardHeader>
              <div className="desk-platform-mini">
                <div className="desk-platform-card__icon">
                  <TikTokIcon />
                </div>
                <h3 className="st-text-h3 desk-card-title">
                  {dashboard.tiktokCardTitle}
                </h3>
              </div>
              <Badge variant="warning">{status.comingSoon}</Badge>
            </CardHeader>
            <CardBody>
              <p className="st-text-body desk-card-text">
                {dashboard.tiktokCardDescription}
              </p>
            </CardBody>
          </Card>
        </div>
      </section>

      <section className="desk-grid desk-grid--two" aria-label={dashboard.overlaySummaryTitle}>
        <Card padding="lg">
          <CardHeader>
            <h2 className="st-text-h3 desk-card-title">
              {dashboard.overlaySummaryTitle}
            </h2>
            <div className="desk-icon-box desk-icon-box--sm">
              <Icon size="sm" tone="accent">
                <LayersIcon />
              </Icon>
            </div>
          </CardHeader>
          <CardBody>
            <div className="desk-metric">
              <span className="desk-metric__value">0</span>
              <span className="st-text-small desk-card-muted">
                {dashboard.overlaySummaryCountLabel}
              </span>
            </div>
            <p className="st-text-body desk-card-text">
              {dashboard.overlaySummaryDescription}
            </p>
          </CardBody>
          <CardFooter>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigate('overlay')}
              rightIcon={
                <Icon size="sm">
                  <ArrowRightIcon />
                </Icon>
              }
            >
              {dashboard.quickActionOverlay}
            </Button>
          </CardFooter>
        </Card>

        <Card padding="lg">
          <CardHeader>
            <h2 className="st-text-h3 desk-card-title">
              {dashboard.recentActivityTitle}
            </h2>
            <div className="desk-icon-box desk-icon-box--sm">
              <Icon size="sm" tone="secondary">
                <ActivityIcon />
              </Icon>
            </div>
          </CardHeader>
          <Divider />
          <CardBody>
            <div className="desk-activity-empty">
              <p className="st-text-label desk-card-title">
                {dashboard.recentActivityEmptyTitle}
              </p>
              <p className="st-text-small desk-card-muted">
                {dashboard.recentActivityEmptyDescription}
              </p>
            </div>
          </CardBody>
        </Card>
      </section>

      <section className="desk-section" aria-labelledby="desk-quick-actions-heading">
        <Card padding="lg">
          <CardHeader>
            <h2 id="desk-quick-actions-heading" className="st-text-h3 desk-card-title">
              {dashboard.quickActionsTitle}
            </h2>
          </CardHeader>
          <CardBody>
            <div className="desk-quick-actions">
              {quickActions.map((action) => {
                const ActionIcon = action.icon;
                return (
                  <Button
                    key={action.route}
                    variant="secondary"
                    size="md"
                    onClick={() => onNavigate(action.route)}
                    className="desk-quick-action-btn"
                    leftIcon={
                      <Icon size="sm" tone="accent">
                        <ActionIcon />
                      </Icon>
                    }
                  >
                    {action.label}
                  </Button>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </section>
    </div>
  );
}
