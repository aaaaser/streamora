import { Badge, Card, Icon } from '@streamora/ui';
import { InfoIcon } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { useLocale } from '../i18n/LocaleContext';
import { ObsPlatformCard, TikTokPlatformCard } from '../platforms';

export function PlatformsPage() {
  const { dictionary } = useLocale();
  const { platforms } = dictionary.desktop;

  return (
    <div className="desk-page">
      <PageHeader
        title={platforms.title}
        description={platforms.description}
      />

      <Card padding="md" className="desk-notice-card">
        <div className="desk-notice">
          <div className="desk-notice__lead">
            <Icon size="sm" tone="accent">
              <InfoIcon />
            </Icon>
            <Badge variant="secondary" size="sm">
              {platforms.noticeBadge}
            </Badge>
          </div>
          <p className="st-text-small desk-card-text">{platforms.noticeText}</p>
        </div>
      </Card>

      <section
        className="desk-grid desk-grid--two"
        aria-label={platforms.title}
      >
        <ObsPlatformCard />
        <TikTokPlatformCard />
      </section>
    </div>
  );
}
