import type { OverlayDescriptor } from '@streamora/types';
import { Badge, Button, Card, CardBody, Icon, Tooltip } from '@streamora/ui';
import { useLocale } from '../i18n/LocaleContext';
import { LayersIcon, PlusIcon } from './Icons';

export interface OverlayListProps {
  readonly items: readonly OverlayDescriptor[];
  readonly onCreateClick: () => void;
}

export function OverlayList({ items, onCreateClick }: OverlayListProps) {
  const { dictionary } = useLocale();
  const { overlay, status } = dictionary.desktop;

  if (items.length === 0) {
    return (
      <Card padding="lg">
        <CardBody>
          <div className="desk-empty-state">
            <div className="desk-icon-box">
              <Icon size="md" tone="accent">
                <LayersIcon />
              </Icon>
            </div>
            <h2 className="st-text-h3 desk-card-title">{overlay.emptyTitle}</h2>
            <p className="st-text-body desk-card-text desk-empty-state__desc">
              {overlay.emptyDescription}
            </p>
            <Button
              variant="primary"
              onClick={onCreateClick}
              leftIcon={
                <Icon size="sm">
                  <PlusIcon />
                </Icon>
              }
            >
              {overlay.emptyAction}
            </Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="desk-overlay-list" role="list">
      {items.map((item) => {
        const statusLabel =
          item.status === 'draft' ? status.draft : status.inactive;
        const statusVariant = item.status === 'draft' ? 'warning' : 'neutral';

        return (
          <Card key={item.id} padding="md" role="listitem">
            <div className="desk-overlay-row">
              <div className="desk-overlay-row__info">
                <span className="st-text-label desk-card-title">
                  {item.name}
                </span>
                <span className="st-text-small desk-card-muted">
                  {overlay.typeGeneric}
                </span>
              </div>

              <div className="desk-overlay-row__meta">
                <Badge variant={statusVariant}>{statusLabel}</Badge>
                <div className="desk-overlay-row__actions">
                  <Tooltip content={overlay.actionPlaceholderTooltip} placement="top">
                    <Button variant="secondary" size="sm" disabled>
                      {overlay.editAction}
                    </Button>
                  </Tooltip>
                  <Tooltip content={overlay.actionPlaceholderTooltip} placement="top">
                    <Button variant="ghost" size="sm" disabled>
                      {overlay.deleteAction}
                    </Button>
                  </Tooltip>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
