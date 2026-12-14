import type { ReactNode } from 'react';
import {
  Badge,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  type BadgeVariant,
} from '@streamora/ui';

export interface PlatformCardProps {
  readonly brandIcon: ReactNode;
  readonly name: string;
  readonly subtitle: string;
  readonly statusLabel: string;
  readonly statusVariant?: BadgeVariant;
  readonly infoHeading: string;
  readonly children: ReactNode;
  readonly footer?: ReactNode;
}

/**
 * Platform-independent card shell.
 * Contains no platform-specific assumptions so new streaming platforms
 * can be added without modifying shared presentation components.
 */
export function PlatformCard({
  brandIcon,
  name,
  subtitle,
  statusLabel,
  statusVariant = 'neutral',
  infoHeading,
  children,
  footer,
}: PlatformCardProps) {
  return (
    <Card padding="lg" className="desk-platform-card">
      <CardHeader>
        <div className="desk-platform-card__identity">
          <div className="desk-platform-card__icon">{brandIcon}</div>
          <div className="desk-platform-card__titles">
            <h2 className="st-text-h3 desk-card-title">{name}</h2>
            <p className="st-text-small desk-card-muted">{subtitle}</p>
          </div>
        </div>
        <Badge variant={statusVariant}>{statusLabel}</Badge>
      </CardHeader>

      <Divider />

      <CardBody className="desk-platform-card__body">
        <h3 className="st-text-label desk-platform-card__section-heading">
          {infoHeading}
        </h3>
        {children}
      </CardBody>

      {footer ? <CardFooter>{footer}</CardFooter> : null}
    </Card>
  );
}
