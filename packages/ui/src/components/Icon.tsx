import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type IconTone =
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error';

export interface IconProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly children: ReactNode;
  readonly size?: IconSize;
  readonly tone?: IconTone;
  readonly label?: string;
}

export function Icon({
  children,
  size = 'md',
  tone = 'inherit',
  label,
  className,
  ...rest
}: IconProps) {
  const isAccessible = typeof label === 'string' && label.trim().length > 0;

  return (
    <span
      {...rest}
      role={isAccessible ? 'img' : undefined}
      aria-label={isAccessible ? label : undefined}
      aria-hidden={isAccessible ? undefined : true}
      className={cn(
        'st-icon',
        `st-icon--${size}`,
        `st-icon--${tone}`,
        className,
      )}
    >
      {children}
    </span>
  );
}
