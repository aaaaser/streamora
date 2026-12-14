import { useState } from 'react';
import type { OverlayDescriptor } from '@streamora/types';
import { Badge, Button, Icon, Modal } from '@streamora/ui';
import { PlusIcon } from '../components/Icons';
import { OverlayList } from '../components/OverlayList';
import { PageHeader } from '../components/PageHeader';
import { useLocale } from '../i18n/LocaleContext';

const INITIAL_OVERLAYS: readonly OverlayDescriptor[] = [];

export function OverlayPage() {
  const { locale, dictionary } = useLocale();
  const { overlay } = dictionary.desktop;
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <div className="desk-page">
      <PageHeader
        title={overlay.title}
        description={overlay.description}
        actions={
          <Button
            variant="primary"
            onClick={() => setCreateModalOpen(true)}
            leftIcon={
              <Icon size="sm">
                <PlusIcon />
              </Icon>
            }
          >
            {overlay.createButton}
          </Button>
        }
      />

      <section className="desk-section" aria-labelledby="desk-overlay-list-heading">
        <div className="desk-section__header">
          <h2 id="desk-overlay-list-heading" className="st-text-h2 desk-section__title">
            {overlay.listHeading}
          </h2>
          <Badge variant="neutral" className="desk-tabular-num">
            {`${INITIAL_OVERLAYS.length} ${overlay.countSuffix}`}
          </Badge>
        </div>

        <OverlayList
          items={INITIAL_OVERLAYS}
          onCreateClick={() => setCreateModalOpen(true)}
        />
      </section>

      <Modal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title={overlay.modalTitle}
        description={overlay.modalDescription}
        locale={locale}
        size="sm"
        footer={
          <Button
            variant="primary"
            size="sm"
            onClick={() => setCreateModalOpen(false)}
          >
            {overlay.modalClose}
          </Button>
        }
      >
        <p className="st-text-body desk-card-text">{overlay.modalBody}</p>
      </Modal>
    </div>
  );
}
