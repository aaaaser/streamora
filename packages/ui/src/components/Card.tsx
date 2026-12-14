import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

export type CardVariant = 'default' | 'subtle' | 'outlined';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  readonly variant?: CardVariant;
  readonly padding?: CardPadding;
  readonly interactive?: boolean;
  readonly children?: ReactNode;
}

export function Card({
  variant = 'default',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      {...rest}
      className={cn(
        'st-card',
        variant !== 'default' && `st-card--${variant}`,
        `st-card--pad-${padding}`,
        interactive && 'st-card--interactive',
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface CardSectionProps extends HTMLAttributes<HTMLDivElement> {
  readonly children?: ReactNode;
}

export function CardHeader({ className, children, ...rest }: CardSectionProps) {
  return (
    <div {...rest} className={cn('st-card__header', className)}>
      {children}
    </div>
  );
}

export function CardBody({ className, children, ...rest }: CardSectionProps) {
  return (
    <div {...rest} className={cn('st-card__body', className)}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...rest }: CardSectionProps) {
  return (
    <div {...rest} className={cn('st-card__footer', className)}>
      {children}
    </div>
  );
}
