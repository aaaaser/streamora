import { useState } from 'react';
import { Button, Modal } from '@streamora/ui';
import { useLocale } from '../../i18n/LocaleContext';
import { PlatformCard } from '../PlatformCard';
import { ObsIcon } from './ObsIcon';

export function ObsPlatformCard() {
  const { locale, dictionary } = useLocale();
  const { platforms, status } = dictionary.desktop;
  const { obs } = platforms;
  const [configOpen, setConfigOpen] = useState(false);

  return (
    <>
      <PlatformCard
        brandIcon={<ObsIcon />}
        name={obs.name}
        subtitle={obs.subtitle}
        statusLabel={status.notConfigured}
        statusVariant="neutral"
        infoHeading={obs.infoHeading}
        footer={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConfigOpen(true)}
          >
            {obs.configureAction}
          </Button>
        }
      >
        <p className="st-text-body desk-card-text">{obs.infoPlaceholder}</p>
      </PlatformCard>

      <Modal
        open={configOpen}
        onClose={() => setConfigOpen(false)}
        title={obs.modalTitle}
        description={obs.modalDescription}
        locale={locale}
        size="sm"
        footer={
          <Button variant="primary" size="sm" onClick={() => setConfigOpen(false)}>
            {obs.modalClose}
          </Button>
        }
      >
        <p className="st-text-body desk-card-text">{obs.modalBody}</p>
      </Modal>
    </>
  );
}
