import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  readonly orientation?: DividerOrientation;
  readonly spacing?: DividerSpacing;
  readonly label?: string;
}

export function Divider({
  orientation = 'horizontal',
  spacing = 'none',
  label,
  className,
  ...rest
}: DividerProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div
        {...rest}
        role="separator"
        aria-orientation="horizontal"
        className={cn(
          'st-divider-labeled',
          spacing !== 'none' && `st-divider-labeled--spacing-${spacing}`,
          className,
        )}
      >
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div
      {...rest}
      role="separator"
      aria-orientation={orientation}
      className={cn(
        'st-divider',
        `st-divider--${orientation}`,
        spacing !== 'none' && `st-divider--spacing-${spacing}`,
        className,
      )}
    />
  );
}
