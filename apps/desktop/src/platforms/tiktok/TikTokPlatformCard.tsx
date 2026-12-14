import { Button, Tooltip } from '@streamora/ui';
import { useLocale } from '../../i18n/LocaleContext';
import { PlatformCard } from '../PlatformCard';
import { TikTokIcon } from './TikTokIcon';

export function TikTokPlatformCard() {
  const { dictionary } = useLocale();
  const { platforms, status } = dictionary.desktop;
  const { tiktok } = platforms;

  return (
    <PlatformCard
      brandIcon={<TikTokIcon />}
      name={tiktok.name}
      subtitle={tiktok.subtitle}
      statusLabel={status.comingSoon}
      statusVariant="warning"
      infoHeading={tiktok.availabilityHeading}
      footer={
        <Tooltip content={tiktok.configureTooltip} placement="top">
          <Button variant="secondary" size="sm" disabled>
            {tiktok.configureAction}
          </Button>
        </Tooltip>
      }
    >
      <p className="st-text-body desk-card-text">{tiktok.availabilityBody}</p>
      <p className="st-text-small desk-evaluation-note">
        {tiktok.evaluationNote}
      </p>
    </PlatformCard>
  );
}
